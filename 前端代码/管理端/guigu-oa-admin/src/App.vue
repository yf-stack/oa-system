<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script>
export default {
  name: 'App',
  watch: {
    '$i18n.locale': {
      handler(val) {
        if (['ar', 'he'].includes(val)) {
          document.body.setAttribute('dir', 'rtl')
        } else {
          document.body.setAttribute('dir', 'ltr')
        }
      },
      immediate: true
    }
  }
}
</script>
