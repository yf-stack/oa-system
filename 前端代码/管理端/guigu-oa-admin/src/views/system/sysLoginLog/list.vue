<template>
  <div class="app-container">
    <div class="search-div">
      <el-form label-width="70px" size="small">
        <el-row>
          <el-col :span="24">
             <h3>{{ $t('sysLoginLog.name') }}</h3>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <div class="tools-div">
      <el-button type="primary" icon="el-icon-search" size="mini">{{ $t('common.refresh') }}</el-button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SysLoginLogList',
  data() {
    return {
      list: []
    }
  }
}
</script>

