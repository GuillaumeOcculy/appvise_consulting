import { BatchLogRecordProcessor, LoggerProvider } from '@opentelemetry/sdk-logs'
import { OTLPLogExporter } from '@opentelemetry/exporter-logs-otlp-http'
import { SeverityNumber, type AnyValueMap, type Logger } from '@opentelemetry/api-logs'
import { resourceFromAttributes } from '@opentelemetry/resources'
import { after } from 'next/server'

// Dedicated PostHog logger (server only). Only lines emitted through
// `logToPostHog` are exported: existing console.* output is untouched.
// To route more of the app's logging to PostHog, call `logToPostHog` from
// those places (or wrap them) – nothing is attached globally.

const TOKEN_VAR = 'NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN'
const HOST_VAR = 'NEXT_PUBLIC_POSTHOG_HOST'

let provider: LoggerProvider | null | undefined
let logger: Logger | null = null

function init() {
  if (provider !== undefined) return
  const token = process.env[TOKEN_VAR]
  const host = process.env[HOST_VAR]
  if (!token || !host) {
    provider = null
    if (process.env.NODE_ENV !== 'production') {
      const missing = !token ? TOKEN_VAR : HOST_VAR
      console.warn(
        `${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`,
      )
    }
    return
  }
  provider = new LoggerProvider({
    resource: resourceFromAttributes({ 'service.name': 'appvise-consulting' }),
    processors: [
      new BatchLogRecordProcessor({
        exporter: new OTLPLogExporter({
          url: `${host.replace(/\/$/, '')}/i/v1/logs`,
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }),
      }),
    ],
  })
  // Logger comes from the provider we built, not the global `logs` API.
  logger = provider.getLogger('appvise-consulting')
}

type Level = 'info' | 'warn' | 'error'

const SEVERITY: Record<Level, SeverityNumber> = {
  info: SeverityNumber.INFO,
  warn: SeverityNumber.WARN,
  error: SeverityNumber.ERROR,
}

/** Emit a log line to PostHog Logs. Never throws, never blocks. */
export function logToPostHog(level: Level, body: string, attributes: AnyValueMap = {}) {
  try {
    init()
    if (!logger || !provider) return
    logger.emit({
      body,
      severityNumber: SEVERITY[level],
      severityText: level.toUpperCase(),
      attributes,
    })
    const p = provider
    // Flush after the response so serverless functions don't freeze with
    // unsent logs. Errors are swallowed: logging must never affect the app.
    after(async () => {
      try {
        await p.forceFlush()
      } catch {}
    })
  } catch {}
}
