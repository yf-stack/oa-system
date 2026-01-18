import zhLocale from 'element-ui/lib/locale/lang/zh-CN'

export default {
  route: {
    dashboard: '首页',
    system: '系统管理',
    sysUser: '用户管理',
    sysRole: '角色管理',
    sysMenu: '菜单管理',
    processMgr: '审批管理',
    processSet: '审批设置',
    processTemplate: '审批模板',
    processType: '审批类型',
    wechat: '公众号',
    menu: '公众号菜单',
    sysDept: '部门管理',
    sysPost: '岗位管理',
    log: '日志',
    sysLoginLog: '登录日志',
    sysOperLog: '操作日志'
  },
  login: {
    title: '云尚办公系统',
    logIn: '登录',
    username: '账号',
    password: '密码',
    any: '随便填',
    thirdparty: '第三方登录',
    thirdpartyTips: '本地不能模拟，请结合自己业务进行模拟！！！'
  },
  documentation: {
    documentation: '文档',
    github: 'Github 地址'
  },
  permission: {
    add: '新增',
    edit: '编辑',
    delete: '删除',
    roles: '你的权限',
    switchRoles: '切换权限',
    tips: '在某些情况下，不适合使用 v-permission。例如：Element-UI 的 el-tab 或 el-table-column 以及其它动态渲染 dom 的场景。你只能通过 v-if 来实现。',
    deleteConfirm: '确认删除吗？',
    confirm: '确定',
    cancel: '取消'
  },
  guide: {
    description: '引导页对于一些第一次进入项目的人很有用，你可以简单介绍下项目的功能。本 Demo 是基于',
    button: '打开引导'
  },
  components: {
    documentation: '文档',
    tinymceTips: '富文本是管理后台一个核心的功能，但同时又是一个有很多坑的地方。在选择富文本的过程中我也走了不少的弯路，市面上常见的富文本都基本用过了，最终权衡了一下选择了Tinymce。更详细的富文本比较和介绍见',
    dropzoneTips: '由于我司业务有特殊需求，并且要传七牛 所以没用第三方，选择了自己封装。代码非常的简单，具体代码你可以在这里看到 @/components/Dropzone',
    stickyTips: '当页面滚动到预设的位置会吸附在顶部',
    backToTopTips1: '页面滚动到指定位置会在右下角出现返回顶部按钮',
    backToTopTips2: '可自定义按钮的样式、show/hide、出现的高度、返回的位置 如需文字提示，可在外部使用Element-UI el-tooltip元素',
    imageUploadTips: '由于我在使用时它只有vue@1版本，而且和mockjs不兼容，所以自己改造了一下，如果大家要使用的话，优先还是使用官方版本。'
  },
  table: {
    dynamicTips1: '固定表头, 按照表头顺序排序',
    dynamicTips2: '不固定表头, 按照点击顺序排序',
    dragTips1: '默认顺序',
    dragTips2: '拖拽后顺序',
    title: '标题',
    importance: '重要性',
    type: '类型',
    remark: '点评',
    search: '搜索',
    add: '添加',
    export: '导出',
    reviewer: '审核人',
    id: '序号',
    date: '时间',
    author: '作者',
    readings: '阅读数',
    status: '状态',
    actions: '操作',
    edit: '编辑',
    publish: '发布',
    draft: '草稿',
    delete: '删除',
    cancel: '取 消',
    confirm: '确 定'
  },
  errorLog: {
    tips: '请点击右上角bug小图标',
    description: '现在的管理后台基本都是spa的形式了，它增强了用户体验，但同时也会增加页面出问题的可能性，可能一个小小的疏忽就导致整个页面的死锁。好在 Vue 官网提供了一个方法来捕获处理异常，你可以在其中进行错误处理或者异常上报。',
    documentation: '文档介绍'
  },
  excel: {
    export: '导出',
    selectedExport: '导出已选择项',
    placeholder: '请输入文件名(默认excel-list)'
  },
  zip: {
    export: '导出',
    placeholder: '请输入文件名(默认file)'
  },
  pdf: {
    tips: '这里使用   window.print() 来实现下载pdf的功能'
  },
  theme: {
    change: '换肤',
    documentation: '换肤文档',
    tips: 'Tips: 它区别于 navbar 上的 theme-pick, 是两种不同的换肤方法，各自有不同的应用场景，具体请参考文档。'
  },
  tagsView: {
    refresh: '刷新',
    close: '关闭',
    closeOthers: '关闭其它',
    closeAll: '关闭所有'
  },
  settings: {
    title: '系统布局配置',
    theme: '主题色',
    tagsView: '开启 Tags-View',
    fixedHeader: '固定 Header',
    sidebarLogo: '侧边栏 Logo'
  },
  common: {
    add: '添加',
    edit: '编辑',
    delete: '删除',
    operation: '操作',
    select: '请选择',
    cancel: '取消',
    ok: '确定',
    success: '操作成功',
    deleteConfirm: '此操作将永久删除该记录, 是否继续?',
    tip: '提示',
    cancelDelete: '取消删除',
    selectAll: '全选',
    save: '保存',
    batchDelete: '批量删除',
    selectDeleteRecord: '请选择要删除的记录',
    back: '返回',
    switchLanguageSuccess: '切换语言成功',
    language: {
      zh: '中文',
      en: 'English'
    }
  },
  dashboard: {
    name: '姓名: '
  },
  navbar: {
    home: '首页',
    github: '项目地址',
    docs: '文档',
    logout: '退出登录'
  },
  sysUser: {
    username: '用户名',
    name: '姓名',
    phone: '手机号码',
    post: '岗位',
    dept: '部门',
    role: '所属角色',
    status: '状态',
    assignRole: '分配角色',
    password: '密码',
    keywordPlaceholder: '用户名/姓名/手机号码'
  },
  sysRole: {
    roleName: '角色名称',
    roleCode: '角色编码',
    assignAuth: '分配权限',
    authRole: '授权角色'
  },
  processType: {
    typeName: '类型名称',
    description: '描述'
  },
  processTemplate: {
    templateName: '审批名称',
    icon: '图标',
    processType: '审批类型',
    description: '描述',
    viewTemplate: '查看审批模板',
    editSettings: '修改审批设置',
    publish: '发布',
    publishedSuccess: '发布成功',
    baseInfo: '基本信息',
    formInfo: '表单信息',
    addTemplate: '添加审批模板',
    baseSettings: '基本设置',
    formSettings: '表单设置',
    flowSettings: '流程设置',
    previous: '上一步',
    next: '下一步',
    submit: '提交保存',
    selectProcessType: '请选择审批类型',
    selectIcon: '请选择审批图标',
    uploadText: '将Activiti流程设计文件拖到此处，或点击上传',
    uploadTip: '只能上传zip压缩文件，且不超过2048kb',
    fileFormatError: '文件格式不正确!'
  },
  wechatMenu: {
    syncMenu: '同步菜单',
    removeMenu: '删除菜单',
    name: '菜单名称',
    type: '菜单类型',
    url: '菜单URL',
    key: '菜单KEY',
    sort: '排序',
    typeView: '链接',
    typeClick: '事件',
    selectParent: '选择一级菜单',
    menuRemoved: '菜单已删除',
    syncConfirm: '你确定上传菜单吗, 是否继续?',
    syncCancel: '取消上传'
  },
  processMgr: {
    processCode: '审批编号',
    title: '标题',
    user: '用户',
    processType: '审批类型',
    processTemplate: '审批模板',
    description: '描述',
    status: '状态',
    operateTime: '操作时间',
    processing: '审批中',
    finished: '已完成',
    rejected: '驳回',
    view: '查看',
    statusProcessing: '进行中',
    statusFinished: '已完成',
    statusRejected: '驳回',
    keywordPlaceholder: '审批编号/标题/手机号码/姓名'
  },
  sysPost: {
    name: '岗位管理'
  },
  sysDept: {
    name: '部门管理'
  },
  sysLoginLog: {
    name: '登录日志'
  },
  sysOperLog: {
    name: '操作日志'
  },
  sysMenu: {
    menuName: '菜单名称',
    icon: '图标',
    perms: '权限标识',
    path: '路由地址',
    component: '组件路径',
    sortValue: '排序',
    status: '状态',
    type: '菜单类型',
    parentName: '上级菜单',
    directory: '目录',
    menu: '菜单',
    button: '按钮',
    normal: '正常',
    stop: '停用',
    addChild: '添加下级节点',
    pathTooltip: '访问的路由地址，如：`sysUser`',
    componentTooltip: '访问的组件路径，如：`system/user/index`，默认在`views`目录下',
    permsTooltip: '控制器中定义的权限字符，如：@PreAuthorize(hasAuthority(\'bnt.sysRole.list\'))',
    pathPlaceholder: '请输入路由地址',
    componentPlaceholder: '请输入组件路径',
    permsPlaceholder: '请输入权限标识'
  },
  utils: {
    justNow: '刚刚',
    minutesAgo: '{number}分钟前',
    hoursAgo: '{number}小时前',
    daysAgo: '{number}天前',
    months: '月',
    days: '日',
    hours: '时',
    minutes: '分',
    dayNames: ['日', '一', '二', '三', '四', '五', '六']
  },
  request: {
    error: '错误',
    logoutConfirm: '您已被登出，可以取消继续留在该页面，或者重新登录',
    logoutTitle: '确定登出',
    reLogin: '重新登录'
  },
  login: {
    title: '系统登录',
    username: '用户名',
    password: '密码',
    login: '登录',
    usernameError: '请输入正确的用户名',
    passwordError: '密码不能少于6位',
    usernameTip: '用户名: admin',
    passwordTip: '密码: 任意'
  },
  ...zhLocale
}
