<template>
  <div class="app-container">
    <div class="search-div">
      <el-form label-width="70px" size="small">
        <el-row>
          <el-col :span="24">
             <h3>{{ $t('sysDept.name') }}</h3>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <div class="tools-div">
      <el-button type="success" icon="el-icon-plus" size="mini">{{ $t('common.add') }}</el-button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SysDeptList',
  data() {
    return {
      list: []
    }
  }
}
</script>
