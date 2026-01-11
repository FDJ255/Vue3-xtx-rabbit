// 处理CSS样式兼容性 —— PostCSS + Autoprefixer 的组合
export default {
  plugins: {
    autoprefixer: {
      overrideBrowserslist: ['> 1%', 'last 2 versions'],
    },
  },
}
