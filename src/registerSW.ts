import { registerSW } from 'virtual:pwa-register'

export const updateServiceWorker = registerSW({
  onNeedRefresh() {
    console.log('Service worker update available.')
  },
  onOfflineReady() {
    console.log('Offline ready: app is available without network.')
  }
})
