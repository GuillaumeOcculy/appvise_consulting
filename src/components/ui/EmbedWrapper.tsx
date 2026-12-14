'use client'

import { useEffect, useRef, useState } from 'react'

interface EmbedWrapperProps {
  src: string
  title: string
  /** Hauteur de départ. Reste la hauteur définitive si `autoResizeOrigin` n'est pas fourni. */
  height: number
  fallbackMessage: string
  fallbackContact: string
  /**
   * Origine d'une page embarquée qui parle le protocole « iframe-resizer » (Zcal) :
   * le cadre prend alors la hauteur réelle du contenu au lieu de le couper ou de laisser du vide.
   */
  autoResizeOrigin?: string
}

// Protocole « iframe-resizer » v4, celui du script d'intégration officiel de Zcal
// (static.zcal.co/embed/v1/embed.js). On en reprend le strict nécessaire ici pour ne pas
// charger de script tiers : on envoie le message d'initialisation, la page répond avec sa hauteur.
const RESIZER_ID = 'embed-auto'
const RESIZER_PREFIX = `[iFrameSizer]${RESIZER_ID}:`
const RESIZER_INIT = `${RESIZER_PREFIX}8:false:false:32:true:true:null:taggedElement:null:null:0:false:parent:scroll:true`
const RESIZER_READY = '[iFrameResizerChild]Ready'
// Messages du même protocole qui ne portent pas une hauteur (leur premier nombre est autre chose).
const RESIZER_NOT_A_SIZE = new Set([
  'scrollTo', 'scrollToOffset', 'inPageLink', 'message', 'mouseenter', 'mouseleave',
  'autoResize', 'pageInfo', 'pageInfoStop', 'close', 'reset',
])

export default function EmbedWrapper({ src, title, height, fallbackMessage, fallbackContact, autoResizeOrigin }: EmbedWrapperProps) {
  const [loaded, setLoaded] = useState(false)
  const [timedOut, setTimedOut] = useState(false)
  const [contentHeight, setContentHeight] = useState<number | null>(null)
  const loadedRef = useRef(false)
  const iframeRef = useRef<HTMLIFrameElement>(null)

  const handleLoad = () => {
    loadedRef.current = true
    setLoaded(true)
    if (autoResizeOrigin) iframeRef.current?.contentWindow?.postMessage(RESIZER_INIT, autoResizeOrigin)
  }

  useEffect(() => {
    if (!autoResizeOrigin) return

    const onMessage = (event: MessageEvent) => {
      const frame = iframeRef.current?.contentWindow
      if (!frame || event.source !== frame || event.origin !== autoResizeOrigin) return
      if (typeof event.data !== 'string') return
      // La page embarquée peut être prête après notre premier envoi : elle le signale, on renvoie.
      if (event.data === RESIZER_READY) {
        frame.postMessage(RESIZER_INIT, autoResizeOrigin)
        return
      }
      if (!event.data.startsWith(RESIZER_PREFIX)) return
      const [rawHeight, , type] = event.data.slice(RESIZER_PREFIX.length).split(':')
      if (RESIZER_NOT_A_SIZE.has(type)) return
      const next = Math.ceil(Number(rawHeight))
      if (next > 0) setContentHeight(next)
    }

    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [autoResizeOrigin])

  useEffect(() => {
    if (!src) {
      setTimedOut(true)
      return
    }

    const id = setTimeout(() => {
      if (!loadedRef.current) setTimedOut(true)
    }, 10000)

    return () => clearTimeout(id)
  }, [src])

  if (timedOut) {
    return (
      <div className="rounded-xl p-8 text-center">
        <p className="text-ink/70 mb-2">{fallbackMessage}</p>
        {fallbackContact && (
          <a href={`mailto:${fallbackContact}`} className="text-primary hover:underline">
            {fallbackContact}
          </a>
        )}
      </div>
    )
  }

  return (
    <div className="relative">
      {!loaded && (
        <div
          className="bg-black/5 animate-pulse rounded-xl"
          style={{ height }}
        />
      )}
      <iframe
        ref={iframeRef}
        src={src}
        title={title}
        width="100%"
        height={contentHeight ?? height}
        loading="lazy"
        onLoad={handleLoad}
        // Une fois chargé, le widget arrive en fondu à la place du bloc d'attente au lieu d'apparaître d'un coup.
        className={`block transition-opacity duration-200 ease-out ${loaded ? '' : 'absolute inset-0 opacity-0'}`}
        style={{ border: 'none' }}
      />
    </div>
  )
}
