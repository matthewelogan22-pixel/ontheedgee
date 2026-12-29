import { useEffect } from 'react'
import { TextPage } from '../Chrome.jsx'

export default function NotFound() {
  // Unknown paths are served index.html with a 200, so tell search engines not to index them.
  useEffect(() => {
    document.title = 'Page not found | On The Edge'
    const robots = document.createElement('meta')
    robots.name = 'robots'
    robots.content = 'noindex'
    document.head.appendChild(robots)
    const canonical = document.querySelector('link[rel="canonical"]')
    const old = canonical ? canonical.getAttribute('href') : null
    if (canonical) canonical.remove()
    return () => {
      robots.remove()
      if (old) {
        const link = document.createElement('link')
        link.rel = 'canonical'
        link.href = old
        document.head.appendChild(link)
      }
    }
  }, [])
  return (
    <TextPage
      title="Page not found"
      lede="The page you're looking for doesn't exist, or it's moved."
      actions={<><a className="ch-btn" href="/">Go to the homepage</a><a className="ch-btn light" href="/examples">See the example sites</a></>}
    />
  )
}
