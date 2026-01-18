<template>
  <div class="app-container">

    <!-- 工具条 -->
    <div class="tools-div">
      <el-button type="success" icon="el-icon-plus" size="mini" @click="add()">{{ $t('common.add') }}</el-button>
    </div>
    <el-table
      :data="sysMenuList"
      style="width: 100%;margin-bottom: 20px;margin-top: 10px;"
      row-key="id"
      border
      :default-expand-all="false"
      :tree-props="{children: 'children'}">

      <el-table-column prop="name" :label="$t('sysMenu.menuName')" width="160"/>
      <el-table-column :label="$t('sysMenu.icon')">
        <template slot-scope="scope">
          <i :class="scope.row.icon"></i>
        </template>
      </el-table-column>
      <el-table-column prop="perms" :label="$t('sysMenu.perms')" width="160"/>
      <el-table-column prop="path" :label="$t('sysMenu.path')" width="120"/>
      <el-table-column prop="component" :label="$t('sysMenu.component')" width="160"/>
      <el-table-column prop="sortValue" :label="$t('sysMenu.sortValue')" width="60"/>
      <el-table-column :label="$t('sysMenu.status')" width="80">
        <template slot-scope="scope">
          <el-switch
            v-model="scope.row.status === 1" disabled="true">
          </el-switch>
        </template>
      </el-table-column>
      <el-table-column prop="createTime" :label="$t('common.createTime')" width="160"/>
      <el-table-column :label="$t('common.operation')" width="180" align="center" fixed="right">
        <template slot-scope="scope">
          <el-button type="success" v-if="scope.row.type !== 2" icon="el-icon-plus" size="mini" @click="add(scope.row)" :title="$t('sysMenu.addChild')"/>
          <el-button type="primary" icon="el-icon-edit" size="mini" @click="edit(scope.row)" :title="$t('common.edit')"/>
          <el-button type="danger" icon="el-icon-delete" size="mini" @click="removeDataById(scope.row.id)" :title="$t('common.delete')" :disabled="scope.row.children.length > 0"/>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="40%" >
      <el-form ref="dataForm" :model="sysMenu" label-width="150px" size="small" style="padding-right: 40px;">
        <el-form-item :label="$t('sysMenu.parentName')" v-if="sysMenu.id === ''">
          <el-input v-model="sysMenu.parentName" disabled="true"/>
        </el-form-item>
        <el-form-item :label="$t('sysMenu.type')" prop="type">
          <el-radio-group v-model="sysMenu.type" :disabled="typeDisabled">
            <el-radio :label="0" :disabled="type0Disabled">{{ $t('sysMenu.directory') }}</el-radio>
            <el-radio :label="1" :disabled="type1Disabled">{{ $t('sysMenu.menu') }}</el-radio>
            <el-radio :label="2" :disabled="type2Disabled">{{ $t('sysMenu.button') }}</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item :label="$t('sysMenu.menuName')" prop="name">
          <el-input v-model="sysMenu.name"/>
        </el-form-item>
        <el-form-item :label="$t('sysMenu.icon')" prop="icon" v-if="sysMenu.type !== 2">
          <el-select v-model="sysMenu.icon" clearable>
            <el-option v-for="item in iconList" :key="item.class" :label="item.class" :value="item.class">
            <span style="float: left;">
             <i :class="item.class"></i>  <!-- 如果动态显示图标，这里添加判断 -->
            </span>
              <span style="padding-left: 6px;">{{ item.class }}</span>
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('sysMenu.sortValue')">
          <el-input-number v-model="sysMenu.sortValue" controls-position="right" :min="0" />
        </el-form-item>
        <el-form-item prop="path">
              <span slot="label">
                <el-tooltip :content="$t('sysMenu.pathTooltip')" placement="top">
                <i class="el-icon-question"></i>
                </el-tooltip>
                {{ $t('sysMenu.path') }}
              </span>
          <el-input v-model="sysMenu.path" :placeholder="$t('sysMenu.pathPlaceholder')" />
        </el-form-item>
        <el-form-item prop="component" v-if="sysMenu.type !== 0">
              <span slot="label">
                <el-tooltip :content="$t('sysMenu.componentTooltip')" placement="top">
                <i class="el-icon-question"></i>
                </el-tooltip>
                {{ $t('sysMenu.component') }}
              </span>
          <el-input v-model="sysMenu.component" :placeholder="$t('sysMenu.componentPlaceholder')" />
        </el-form-item>
        <el-form-item v-if="sysMenu.type === 2">
          <el-input v-model="sysMenu.perms" :placeholder="$t('sysMenu.permsPlaceholder')" maxlength="100" />
          <span slot="label">
                <el-tooltip :content="$t('sysMenu.permsTooltip')" placement="top">
                <i class="el-icon-question"></i>
                </el-tooltip>
                {{ $t('sysMenu.perms') }}
              </span>
        </el-form-item>
        <el-form-item :label="$t('sysMenu.status')" prop="type">
          <el-radio-group v-model="sysMenu.status">
            <el-radio :label="1">{{ $t('sysMenu.normal') }}</el-radio>
            <el-radio :label="0">{{ $t('sysMenu.stop') }}</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false" size="small" icon="el-icon-refresh-right">{{ $t('common.cancel') }}</el-button>
        <el-button type="primary" icon="el-icon-check" @click="saveOrUpdate()" size="small">{{ $t('common.confirm') }}</el-button>
      </span>
    </el-dialog>
  </div>
</template>


<script>
import api from '@/api/system/sysMenu'
const defaultForm = {
  id: '',
  parentId: '',
  name: '',
  type: 0,
  path: '',
  component: '',
  perms: '',
  icon: '',
  sortValue: 1,
  status: 1
}
export default {
  // 定义数据
  data() {
    return {
      sysMenuList: [],
      expandKeys: [], // 需要自动展开的项

      typeDisabled: false,
      type0Disabled: false,
      type1Disabled: false,
      type2Disabled: false,
      dialogTitle: '',

      dialogVisible: false,
      sysMenu: defaultForm,
      saveBtnDisabled: false,

      iconList: [
        {
          class: "el-icon-s-tools",
        },
        {
          class: "el-icon-s-custom",
        },
        {
          class: "el-icon-setting",
        },
        {
          class: "el-icon-user-solid",
        },
        {
          class: "el-icon-s-help",
        },
        {
          class: "el-icon-phone",
        },
        {
          class: "el-icon-s-unfold",
        },
        {
          class: "el-icon-s-operation",
        },
        {
          class: "el-icon-more-outline",
        },
        {
          class: "el-icon-s-check",
        },
        {
          class: "el-icon-tickets",
        },
        {
          class: "el-icon-s-goods",
        },
        {
          class: "el-icon-document-remove",
        },
        {
          class: "el-icon-warning",
        },
        {
          class: "el-icon-warning-outline",
        },
        {
          class: "el-icon-question",
        },
        {
          class: "el-icon-info",
        }
      ]
    }
  },

  // 当页面加载时获取数据
  created() {
    this.fetchData()
  },

  methods: {
    // 调用api层获取数据库中的数据
    fetchData() {
      console.log('加载列表')
      api.findNodes().then(response => {
        this.sysMenuList = response.data
        console.log(this.sysMenuList)
      })
    },

    // 根据id删除数据
    removeDataById(id) {
      this.$confirm(this.$t('common.deleteConfirmText'), this.$t('common.tip'), {
        confirmButtonText: this.$t('common.confirm'),
        cancelButtonText: this.$t('common.cancel'),
        type: 'warning'
      }).then(() => { // promise
        // 点击确定，远程调用ajax
        return api.removeById(id)
      }).then((response) => {
        this.fetchData()
        this.$message.success(response.message || this.$t('common.success'))
      }).catch(() => {
         this.$message.info(this.$t('common.cancelDelete'))
      })
    },

    // 弹出添加或更新的弹框
    add(row) {
      debugger
      this.typeDisabled = false
      this.dialogTitle = this.$t('common.add')
      this.dialogVisible = true

      this.sysMenu = Object.assign({}, defaultForm)
      this.sysMenu.id = ''
      if(row) {
        this.sysMenu.parentId = row.id
        this.sysMenu.parentName = row.name
        //this.sysMenu.component = 'ParentView'
        if(row.type === 0) {
          this.sysMenu.type = 1
          this.typeDisabled = false
          this.type0Disabled = false
          this.type1Disabled = false
          this.type2Disabled = true
        } else if(row.type === 1) {
          this.sysMenu.type = 2
          this.typeDisabled = true
        }
      } else {
        this.dialogTitle = this.$t('common.add')
        this.sysMenu.type = 0
        this.sysMenu.component = 'Layout'
        this.sysMenu.parentId = 0
        this.typeDisabled = false
        this.type0Disabled = false
        this.type1Disabled = false
        this.type2Disabled = true
      }
    },

    // 编辑
    edit(row) {
      debugger
      this.dialogTitle = this.$t('common.edit')
      this.dialogVisible = true

      this.sysMenu = Object.assign({}, row)
      this.typeDisabled = true
    },

    saveOrUpdate() {
      if(this.sysMenu.type === 0 && this.sysMenu.parentId !== 0) {
        this.sysMenu.component = 'ParentView'
      }
      this.$refs.dataForm.validate(valid => {
        if (valid) {
          this.saveBtnDisabled = true // 防止表单重复提交
          if (!this.sysMenu.id) {
            this.saveData()
          } else {
            this.updateData()
          }
        }
      })
    },

    // 新增
    saveData() {
      api.save(this.sysMenu).then(response => {
        this.$message.success(response.message || this.$t('common.success'))
        this.dialogVisible = false
        this.fetchData(this.page)
      })
    },

    // 根据id更新记录
    updateData() {
      api.updateById(this.sysMenu).then(response => {
        this.$message.success(response.message || this.$t('common.success'))
        this.dialogVisible = false
        this.fetchData()
      })
    }
  }
}
</script>