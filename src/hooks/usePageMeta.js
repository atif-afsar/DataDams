import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { pageMeta } from '../seo.js'

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector)
  if (el) el.setAttribute(attr, value)
}

/** Keeps title, description, canonical and social tags in sync on client navigation.
    Copy comes from src/seo.js (the same source the prerendered HTML uses). */
export default function usePageMeta() {
  const { pathname } = useLocation()
  useEffect(() => {
    const m = pageMeta(pathname)
    document.title = m.title
    setMeta('meta[name="description"]', 'content', m.description)
    setMeta('link[rel="canonical"]', 'href', m.url)
    setMeta('meta[property="og:title"]', 'content', m.title)
    setMeta('meta[property="og:description"]', 'content', m.description)
    setMeta('meta[property="og:url"]', 'content', m.url)
    setMeta('meta[name="twitter:title"]', 'content', m.title)
    setMeta('meta[name="twitter:description"]', 'content', m.description)
  }, [pathname])
}
