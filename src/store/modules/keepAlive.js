import { defineStore } from 'pinia'

const useKeepAliveStore = defineStore('keepAlive', {
  state: () => ({
    keepAlives: [],
    show: true
  }),

  getters: {
    currentKeepAlive(state) {
      return { ...state }
    },
  },

  actions: {

    addKeepAlive (component) {
      const path = String(component?.path || '')
      if (path.indexOf('maIframe') > -1) {
        return
      }
      const name = String(component?.name || '')
      if (!name) {
        return
      }
      if (! this.keepAlives.includes(name)) {
        this.keepAlives.push(name)
      }
    },

    removeKeepAlive (component) {
      const name = String(component?.name || '')
      if (!name) {
        return
      }
      const idx = this.keepAlives.indexOf(name)
      if (idx !== -1) {
        this.keepAlives.splice(idx, 1)
      }
    },

    display () { this.show = true },

    hidden  () { this.show = false },

    clearKeepAlive() { this.keepAlives = [] },
  },
})

export default useKeepAliveStore