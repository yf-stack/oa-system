<template>
  <el-dropdown trigger="click" class="international" @command="handleSetLanguage">
    <div>
      <svg-icon class-name="international-icon" icon-class="language" />
    </div>
    <el-dropdown-menu slot="dropdown">
      <el-dropdown-item :disabled="language==='zh'" command="zh">
        {{ $t('common.language.zh') }}
      </el-dropdown-item>
      <el-dropdown-item :disabled="language==='en'" command="en">
        {{ $t('common.language.en') }}
      </el-dropdown-item>
    </el-dropdown-menu>
  </el-dropdown>
</template>

<script>
import Cookies from 'js-cookie'

export default {
  computed: {
    language() {
      return this.$store.getters.language || Cookies.get('language') || 'zh'
    }
  },
  methods: {
    handleSetLanguage(lang) {
      this.$i18n.locale = lang
      this.$store.dispatch('app/setLanguage', lang)
      this.$message({
        message: this.$t('common.switchLanguageSuccess'),
        type: 'success'
      })
    }
  }
}
</script>
