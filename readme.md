# 生产打包

## 
若运行 webpack dev server（开发环境）：Webpack 会把打包文件放到内存中（不写入本地磁盘），这是 devServer 的默认行为；
若运行 webpack（生产打包）：会直接报错，因为生产环境必须指定具体的输出目录（比如 path: path.resolve(__dirname, 'dist')）

Webpack 5+ 废除了 file-loader/url-loader，改用 asset module 处理静态资源（图片、字体、音频等），这个配置指定这些静态资源的输出文件名规则。

## css
CSS loader 放在 module 中，是因为 module.rules 是 Webpack 定义「非 JS 模块处理规则」的专属区域；
核心 CSS loader 组合：
开发环境：style-loader + css-loader + postcss-loader（CSS 嵌入 HTML）；
生产环境：MiniCssExtractPlugin.loader + css-loader + postcss-loader（CSS 提取为独立文件）；
loader 执行顺序是「从右到左」，必须保证 css-loader 在 style-loader/MiniCssExtractPlugin.loader 之前；
postcss-loader 用于自动添加 CSS 前缀，需配合 postcss.config.js 配置

 require('autoprefixer'), // 自动加前缀
 require('postcss-preset-env') // 编译 CSS 新特性