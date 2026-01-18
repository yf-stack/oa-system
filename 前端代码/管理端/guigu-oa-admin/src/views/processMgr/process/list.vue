<template>
  <div class="app-container">

    <div class="search-div">
      <el-form label-width="70px" size="small">
        <el-row>
          <el-col :span="8">
            <el-form-item :label="$t('common.keyword')">
              <el-input style="width: 95%" v-model="searchObj.keyword" :placeholder="$t('processMgr.keywordPlaceholder')"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item :label="$t('processMgr.status')">
              <el-select
                v-model="searchObj.status"
                :placeholder="$t('processMgr.status')" style="width: 100%;"
              >
                <el-option
                  v-for="item in statusList"
                  :key="item.status"
                  :label="item.name"
                  :value="item.status"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item :label="$t('processMgr.operateTime')">
              <el-date-picker
                v-model="createTimes"
                type="datetimerange"
                :range-separator="$t('common.to')"
                :start-placeholder="$t('common.startTime')"
                :end-placeholder="$t('common.endTime')"
                value-format="yyyy-MM-dd HH:mm:ss"
                style="margin-right: 10px;width: 100%;"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row style="display:flex">
          <el-button type="primary" icon="el-icon-search" size="mini" :loading="loading" @click="fetchData()">{{ $t('common.search') }}
          </el-button>
          <el-button icon="el-icon-refresh" size="mini" @click="resetData">{{ $t('common.reset') }}</el-button>
        </el-row>
      </el-form>
    </div>
    <!-- 列表 -->
    <el-table
      v-loading="listLoading"
      :data="list"
      stripe
      border
      style="width: 100%;margin-top: 10px;"
    >

      <el-table-column
        :label="$t('common.serialNumber')"
        width="70"
        align="center"
      >
        <template slot-scope="scope">
          {{ (page - 1) * limit + scope.$index + 1 }}
        </template>
      </el-table-column>
      <el-table-column prop="processCode" :label="$t('processMgr.processCode')" width="130"/>
      <el-table-column prop="title" :label="$t('processMgr.title')" width="180"/>
      <el-table-column prop="name" :label="$t('processMgr.user')"/>
      <el-table-column prop="processTypeName" :label="$t('processMgr.processType')"/>
      <el-table-column prop="processTemplateName" :label="$t('processMgr.processTemplate')"/>
      <el-table-column prop="description" :label="$t('processMgr.description')" width="180"/>
      <el-table-column :label="$t('processMgr.status')">
        <template slot-scope="scope">
          {{ scope.row.status === 1 ? $t('processMgr.processing') : scope.row.status === 2 ? $t('processMgr.finished') : $t('processMgr.rejected') }}
        </template>
      </el-table-column>
      <el-table-column prop="createTime" :label="$t('common.createTime')" width="160"/>

      <el-table-column :label="$t('common.operation')" width="120" align="center">
        <template slot-scope="scope">
          <el-button type="text" size="mini" @click="show(scope.row.id)">{{ $t('processMgr.view') }}</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页组件 -->
    <el-pagination
      :current-page="page"
      :total="total"
      :page-size="limit"
      :page-sizes="[5, 10, 20, 30, 40, 50, 100]"
      style="padding: 30px 0; text-align: center;"
      layout="sizes, prev, pager, next, jumper, ->, total, slot"
      @current-change="fetchData"
      @size-change="changeSize"
    />
  </div>
</template>

<script>
import api from '@/api/process/process'

export default {
  data() {
    return {
      listLoading: true, // 数据是否正在加载
      list: null, // banner列表
      total: 0, // 数据库中的总记录数
      page: 1, // 默认页码
      limit: 10, // 每页记录数
      searchObj: {}, // 查询表单对象
      createTimes: []
    }
  },

  computed: {
    statusList() {
      return [
        { 'status': '1', 'name': this.$t('processMgr.statusProcessing') },
        { 'status': '2', 'name': this.$t('processMgr.statusFinished') },
        { 'status': '-1', 'name': this.$t('processMgr.statusRejected') }
      ]
    }
  },

  // 生命周期函数：内存准备完毕，页面尚未渲染
  created() {
    console.log('list created......')
    this.fetchData()
  },

  // 生命周期函数：内存准备完毕，页面渲染成功
  mounted() {
    console.log('list mounted......')
  },

  methods: {
    // 当页码发生改变的时候
    changeSize(size) {
      console.log(size)
      this.limit = size
      this.fetchData(1)
    },

    // 加载banner列表数据
    fetchData(page = 1) {
      console.log('翻页。。。' + page)
      // 异步获取远程数据（ajax）
      this.page = page

      if (this.createTimes && this.createTimes.length === 2) {
        this.searchObj.createTimeBegin = this.createTimes[0]
        this.searchObj.createTimeEnd = this.createTimes[1]
      }

      api.getPageList(this.page, this.limit, this.searchObj).then(
        response => {
          this.list = response.data.records
          this.total = response.data.total

          // 数据加载并绑定成功
          this.listLoading = false
        }
      )
    },

    // 重置查询表单
    resetData() {
      console.log('重置查询表单')
      this.searchObj = {}
      this.fetchData()
    },
      
    show(id) {
       console.log(id)
    }
  }
}
</script>