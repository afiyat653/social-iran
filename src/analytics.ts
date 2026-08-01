export function sendPageView(path: string) {
  if (typeof window === 'undefined') return
  if ((window as any).gtag) {
    ;(window as any).gtag('config', 'G-XXXXXXX', {
      page_path: path,
    })
  } else {
    console.log('[Analytics] pageview', path)
  }
}
