import enLocale from 'element-ui/lib/locale/lang/en'

export default {
  route: {
    dashboard: 'Dashboard',
    system: 'System Management',
    sysUser: 'User Management',
    sysRole: 'Role Management',
    sysMenu: 'Menu Management',
    processMgr: 'Process Management',
    processSet: 'Process Settings',
    processTemplate: 'Process Template',
    processType: 'Process Type',
    wechat: 'WeChat',
    menu: 'WeChat Menu',
    sysDept: 'Department Management',
    sysPost: 'Post Management',
    sysLoginLog: 'Login Log',
    sysOperLog: 'Operation Log'
  },
  navbar: {
    dashboard: 'Dashboard',
    home: 'Home',
    github: 'Github',
    logOut: 'Log Out',
    logout: 'Log Out',
    profile: 'Profile',
    theme: 'Theme',
    size: 'Global Size',
    docs: 'Docs'
  },
  login: {
    title: 'Guigu OA System',
    logIn: 'Log in',
    username: 'Username',
    password: 'Password',
    any: 'any',
    thirdparty: 'Or connect with',
    thirdpartyTips: 'Can not be simulated on local, so please combine you own business simulation! ! !'
  },
  documentation: {
    documentation: 'Documentation',
    github: 'Github Repository'
  },
  permission: {
    add: 'New',
    edit: 'Edit',
    delete: 'Delete',
    roles: 'Your roles',
    switchRoles: 'Switch roles',
    tips: 'In some cases, using v-permission will have no effect. For example: Element-UI  el-tab or el-table-column and other scenes that dynamically render dom. You can only do this with v-if.',
    deleteConfirm: 'Confirm to remove this?',
    confirm: 'Confirm',
    cancel: 'Cancel'
  },
  guide: {
    description: 'The guide page is useful for some people who entered the project for the first time. You can briefly introduce the features of the project. Demo is based on ',
    button: 'Show Guide'
  },
  components: {
    documentation: 'Documentation',
    tinymceTips: 'Rich text editor is a core part of management system, but at the same time it is a place with lots of problems. In the process of selecting rich texts, I also walked a lot of detours. The common rich text editors and all the problems were all tested. Please note that changing rich text editor is adventurous, causing many problems.',
    dropzoneTips: 'Because my business has special needs, and has to upload images to qiniu, so instead of a third party, I chose encapsulate it by myself. It is very simple, you can see the detail code in @/components/Dropzone.',
    stickyTips: 'when the page is scrolled to the preset position will be sticky on the top.',
    backToTopTips1: 'When the page is scrolled to the specified position, the Back to Top button appears in the lower right corner',
    backToTopTips2: 'You can customize the style of the button, show / hide, height of appearance, height of the return. If you need a text prompt, you can use element-ui el-tooltip elements externally',
    imageUploadTips: 'Since I was using only the vue@1 version, and it is not compatible with mockjs at the moment, I modified it myself, and if you are going to use it, it is better to use official version.'
  },
  table: {
    dynamicTips1: 'Fixed header, sorted by header order',
    dynamicTips2: 'Not fixed header, sorted by click order',
    dragTips1: 'The default order',
    dragTips2: 'The after dragging order',
    title: 'Title',
    importance: 'Imp',
    type: 'Type',
    remark: 'Remark',
    search: 'Search',
    add: 'Add',
    export: 'Export',
    reviewer: 'reviewer',
    id: 'ID',
    date: 'Date',
    author: 'Author',
    readings: 'Readings',
    status: 'Status',
    actions: 'Actions',
    edit: 'Edit',
    publish: 'Publish',
    draft: 'Draft',
    delete: 'Delete',
    cancel: 'Cancel',
    confirm: 'Confirm'
  },
  errorLog: {
    tips: 'Please click the bug icon in the upper right corner',
    description: 'Now the management system are basically the form of the spa, it enhances the user experience, but it also increases the possibility of page problems, a small negligence may lead to the entire page deadlock. Fortunately Vue provides a way to catch handling exceptions, where you can handle errors or report exceptions.',
    documentation: 'Document introduction'
  },
  excel: {
    export: 'Export',
    selectedExport: 'Export Selected Items',
    placeholder: 'Please enter the file name (default excel-list)'
  },
  zip: {
    export: 'Export',
    placeholder: 'Please enter the file name (default file)'
  },
  pdf: {
    tips: 'Here we use window.print() to implement the feature of downloading PDF.'
  },
  theme: {
    change: 'Change Theme',
    documentation: 'Theme documentation',
    tips: 'Tips: It is different from the theme-pick on the navbar is two different skinning methods, each with different application scenarios. Refer to the documentation for details.'
  },
  tagsView: {
    refresh: 'Refresh',
    close: 'Close',
    closeOthers: 'Close Others',
    closeAll: 'Close All'
  },
  settings: {
    title: 'Page Style Setting',
    theme: 'Theme Color',
    tagsView: 'Open Tags-View',
    fixedHeader: 'Fixed Header',
    sidebarLogo: 'Sidebar Logo'
  },
  common: {
    search: 'Search',
    reset: 'Reset',
    add: 'Add',
    edit: 'Edit',
    delete: 'Delete',
    refresh: 'Refresh',
    operation: 'Operation',
    serialNumber: 'NO.',
    createTime: 'Create Time',
    updateTime: 'Update Time',
    cancel: 'Cancel',
    confirm: 'Confirm',
    success: 'Success',
    keyword: 'Keyword',
    startTime: 'Start Date',
    endTime: 'End Date',
    to: 'To',
    selectAll: 'Select All',
    save: 'Save',
    batchDelete: 'Batch Delete',
    selectDeleteRecord: 'Please select the record to delete!',
    back: 'Back',
    tip: 'Tip',
    deleteConfirmText: 'This operation will permanently delete the record. Continue?',
    cancelDelete: 'Delete cancelled',
    switchLanguageSuccess: 'Switch Language Success',
    language: {
      zh: 'Chinese',
      en: 'English'
    }
  },
  dashboard: {
    name: 'Name: '
  },
  processType: {
    typeName: 'Type Name',
    description: 'Description'
  },
  processTemplate: {
    templateName: 'Template Name',
    icon: 'Icon',
    processType: 'Process Type',
    description: 'Description',
    viewTemplate: 'View Template',
    editSettings: 'Edit Settings',
    publish: 'Publish',
    publishedSuccess: 'Published Successfully',
    baseInfo: 'Basic Info',
    formInfo: 'Form Info',
    addTemplate: 'Add Template',
    baseSettings: 'Base Settings',
    formSettings: 'Form Settings',
    flowSettings: 'Flow Settings',
    previous: 'Previous',
    next: 'Next',
    submit: 'Submit',
    selectProcessType: 'Please select process type',
    selectIcon: 'Please select icon',
    uploadText: 'Drag Activiti process design file here, or click to upload',
    uploadTip: 'Only zip files are allowed, and not exceeding 2048kb',
    fileFormatError: 'File format incorrect!'
  },
  wechatMenu: {
    syncMenu: 'Sync Menu',
    removeMenu: 'Remove Menu',
    name: 'Menu Name',
    type: 'Menu Type',
    url: 'Menu URL',
    key: 'Menu KEY',
    sort: 'Sort',
    typeView: 'View',
    typeClick: 'Click',
    selectParent: 'Select Parent Menu',
    menuRemoved: 'Menu Removed',
    syncConfirm: 'Are you sure to upload menu? Continue?',
    syncCancel: 'Upload Cancelled'
  },
  processMgr: {
    processCode: 'Process Code',
    title: 'Title',
    user: 'User',
    processType: 'Process Type',
    processTemplate: 'Process Template',
    description: 'Description',
    status: 'Status',
    operateTime: 'Operate Time',
    processing: 'Processing',
    finished: 'Finished',
    rejected: 'Rejected',
    view: 'View',
    statusProcessing: 'Processing',
    statusFinished: 'Finished',
    statusRejected: 'Rejected',
    keywordPlaceholder: 'Process Code/Title/Phone/Name'
  },
  sysPost: {
    name: 'Post Management'
  },
  sysDept: {
    name: 'Department Management'
  },
  sysLoginLog: {
    name: 'Login Log'
  },
  sysOperLog: {
    name: 'Operation Log'
  },
  sysUser: {
    username: 'Username',
    name: 'Name',
    phone: 'Phone',
    post: 'Post',
    dept: 'Department',
    role: 'Roles',
    status: 'Status',
    assignRole: 'Assign Role',
    password: 'Password',
    keywordPlaceholder: 'Username/Name/Phone'
  },
  sysRole: {
    roleName: 'Role Name',
    roleCode: 'Role Code',
    assignAuth: 'Assign Permissions',
    authRole: 'Authorized Role'
  },
  sysMenu: {
    menuName: 'Menu Name',
    icon: 'Icon',
    perms: 'Permission',
    path: 'Route Path',
    component: 'Component Path',
    sortValue: 'Sort',
    status: 'Status',
    type: 'Menu Type',
    parentName: 'Parent Menu',
    directory: 'Directory',
    menu: 'Menu',
    button: 'Button',
    normal: 'Normal',
    stop: 'Disable',
    addChild: 'Add Sub-node',
    pathTooltip: 'Access route address, e.g. `sysUser`',
    componentTooltip: 'Access component path, e.g. `system/user/index`, default in `views` directory',
    permsTooltip: 'Permission character defined in controller, e.g. @PreAuthorize(hasAuthority(\'bnt.sysRole.list\'))',
    pathPlaceholder: 'Please enter route path',
    componentPlaceholder: 'Please enter component path',
    permsPlaceholder: 'Please enter permission character'
  },
  utils: {
    justNow: 'Just now',
    minutesAgo: '{number} minutes ago',
    hoursAgo: '{number} hours ago',
    daysAgo: '{number} days ago',
    months: ' Month ',
    days: ' Day ',
    hours: ' Hour ',
    minutes: ' Minute ',
    dayNames: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  },
  request: {
    error: 'Error',
    logoutConfirm: 'You have been logged out, you can cancel to stay on this page, or log in again',
    logoutTitle: 'Confirm logout',
    reLogin: 'Re-Login'
  },
  login: {
    title: 'Login Form',
    login: 'Login',
    username: 'Username',
    password: 'Password',
    any: 'any',
    thirdparty: 'Or connect with',
    thirdpartyTips: 'Can not be simulated on local, so please combine you own business simulation! ! !',
    usernameError: 'Please enter the correct user name',
    passwordError: 'The password can not be less than 6 digits',
    usernameTip: 'username: admin',
    passwordTip: 'password: any'
  },
  ...enLocale
}
