<template>
  <div class="app-container">

    <!-- 工具条 -->
    <div class="tools-div">
      <el-button class="btn-add" size="mini" @click="add">{{ $t('common.add') }}</el-button>
      <el-button class="btn-add" size="mini" @click="syncMenu" >{{ $t('wechatMenu.syncMenu') }}</el-button>
      <el-button class="btn-add" size="mini" @click="removeMenu">{{ $t('wechatMenu.removeMenu') }}</el-button>
    </div>

    <el-table
      :data="list"
      style="width: 100%;margin-bottom: 20px;"
      row-key="id"
      border
      default-expand-all
      :tree-props="{children: 'children'}">

      <el-table-column :label="$t('wechatMenu.name')" prop="name" width="350"></el-table-column>
      <el-table-column :label="$t('wechatMenu.type')" width="100">
        <template slot-scope="scope">
          {{ scope.row.type == 'view' ? $t('wechatMenu.typeView') : scope.row.type == 'click' ? $t('wechatMenu.typeClick') : '' }}
        </template>
      </el-table-column>
      <el-table-column :label="$t('wechatMenu.url')" prop="url" ></el-table-column>
      <el-table-column :label="$t('wechatMenu.key')" prop="meunKey"  width="130"></el-table-column>
      <el-table-column :label="$t('wechatMenu.sort')" prop="sort"  width="70"></el-table-column>
      <el-table-column :label="$t('common.operation')" width="170" align="center">
        <template slot-scope="scope">
          <el-button v-if="scope.row.parentId > 0" type="text" size="mini" @click="edit(scope.row.id)">{{ $t('common.edit') }}</el-button>
          <el-button v-if="scope.row.parentId > 0" type="text" size="mini" @click="removeDataById(scope.row.id)">{{ $t('common.delete') }}</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog :title="menu.id ? $t('common.edit') : $t('common.add')" :visible.sync="dialogVisible" width="40%" >
      <el-form ref="flashPromotionForm" label-width="150px" size="small" style="padding-right: 40px;">

        <el-form-item :label="$t('wechatMenu.selectParent')">
          <el-select
            v-model="menu.parentId"
            :placeholder="$t('common.select')">
            <el-option
              v-for="item in list"
              :key="item.id"
              :label="item.name"
              :value="item.id"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('wechatMenu.name')">
          <el-input v-model="menu.name"/>
        </el-form-item>
        <el-form-item :label="$t('wechatMenu.type')">
          <el-radio-group v-model="menu.type">
            <el-radio label="view">{{ $t('wechatMenu.typeView') }}</el-radio>
            <el-radio label="click">{{ $t('wechatMenu.typeClick') }}</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item v-if="menu.type == 'view'" :label="$t('wechatMenu.typeView')">
          <el-input v-model="menu.url"/>
        </el-form-item>
        <el-form-item v-if="menu.type == 'click'" :label="$t('wechatMenu.key')">
          <el-input v-model="menu.meunKey"/>
        </el-form-item>
        <el-form-item :label="$t('wechatMenu.sort')">
          <el-input v-model="menu.sort"/>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false" size="small">{{ $t('common.cancel') }}</el-button>
        <el-button type="primary" @click="saveOrUpdate()" size="small">{{ $t('common.ok') }}</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import menuApi from '@/api/wechat/menu'
const defaultForm = {
  id: null,
  parentId: 1,
  name: '',
  nameId: null,
  sort: 1,
  type: 'view',
  meunKey: '',
  url: ''
}
export default {

  // 定义数据
  data() {
    return {
      list: [],
      dialogVisible: false,
      menu: defaultForm,
      saveBtnDisabled: false
    }
  },

  // 当页面加载时获取数据
  created() {
    this.fetchData()
  },

  methods: {
    removeMenu() {
        menuApi.removeMenu().then(response => {
            this.$message.success(this.$t('wechatMenu.menuRemoved'))
        })
    },
    syncMenu() {
        this.$confirm(this.$t('wechatMenu.syncConfirm'), this.$t('common.tip'), {
            confirmButtonText: this.$t('common.ok'),
            cancelButtonText: this.$t('common.cancel'),
            type: 'warning'
        }).then(() => {
            return menuApi.syncMenu()
        }).then((response) => {
            this.$message.success(response.message)
        }).catch(error => {
            console.log('error', error)
            if (error === 'cancel') {
              this.$message.info(this.$t('wechatMenu.syncCancel'))
            }
        })
    },
    // 调用api层获取数据库中的数据
    fetchData() {
      console.log('加载列表')
      menuApi.findMenuInfo().then(response => {
        this.list = response.data
        console.log(this.list)
      })
    },

    // 根据id删除数据
    removeDataById(id) {
      // debugger
      this.$confirm(this.$t('common.deleteConfirm'), this.$t('common.tip'), {
        confirmButtonText: this.$t('common.ok'),
        cancelButtonText: this.$t('common.cancel'),
        type: 'warning'
      }).then(() => { // promise
        // 点击确定，远程调用ajax
        return menuApi.removeById(id)
      }).then((response) => {
        this.fetchData(this.page)
        this.$message.success(response.message || this.$t('common.success'))
      }).catch(() => {
        this.$message.info(this.$t('common.cancelDelete'))
      })
    },

    // -------------
    add() {
      this.dialogVisible = true
      this.menu = Object.assign({}, defaultForm)
    },

    edit(id) {
      this.dialogVisible = true
      this.fetchDataById(id)
    },

    fetchDataById(id) {
      menuApi.getById(id).then(response => {
        this.menu = response.data
      })
    },

    saveOrUpdate() {
      this.saveBtnDisabled = true // 防止表单重复提交

      if (!this.menu.id) {
        this.saveData()
      } else {
        this.updateData()
      }
    },

    // 新增
    saveData() {
      menuApi.save(this.menu).then(response => {
        this.$message.success(response.message || this.$t('common.success'))
        this.dialogVisible = false
        this.fetchData(this.page)
      })
    },

    // 根据id更新记录
    updateData() {
      menuApi.updateById(this.menu).then(response => {
        this.$message.success(response.message || this.$t('common.success'))
        this.dialogVisible = false
        this.fetchData(this.page)
      })
    }
  }
}
</script>