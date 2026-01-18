// 解决内网穿透，添加该文件
module.exports = {
  devServer: {
    host: 'localhost',
    port: 9090,
    hot: true,
    disableHostCheck: true,
  },
}
