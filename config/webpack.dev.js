function cssLoaderOptions(config) {
 return [
  isProduction ? MiniCssExtractPlugin.loader : 'style-loader',
          {
            loader: 'css-loader',
            options: {
              importLoaders: 1,
              modules: false, // 如需模块化则设为 true
            },
          },
          {
            // postcss 
          loader: 'postcss-loader',
            options: {
              postcssOptions: {
                plugins: ["postcss-preset-env"],  // 自动添加浏览器前缀 -实现兼容性
                //配合browserslist # 注释：兼容最近2个版本的主流浏览器 + 全球市场份额>1% + 非废弃浏览器
            }
          }
        },
        config
 ].filter(Boolean);   //等价array.filter(item => Boolean(item));  如果不传入config则过滤掉undefined
}
module.exports = {
  entry: './src/index.js',
  output: {
    path: undefined,
    filename: 'bundle/[name].js',
    chunkFilename: 'chunk/[name].js',
    assetModuleFilename: 'asset/[name].[hash:8][ext]',
  },
  module: {
    module: {
    rules: [
      // 处理 JS/JSX（可选，React 项目需要）
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: 'babel-loader',
      },
      // 处理 CSS
      {
        test: /\.css$/,
        exclude: /node_modules/,
        use: 
          cssLoaderOptions(),
      },
      {
        test: /\.s[ca]ss$/,
        exclude: /node_modules/,
        use: cssLoaderOptions('sass-loader'),
      },
      {
        test: /\.Less$/,
        exclude: /node_modules/,
        use: cssLoaderOptions('less-loader'),
      },
    
      // 处理静态资源（图片/字体，可选）
      {
        //asset相当于url-loader(base64)和file-loader(放入文件夹)   asset/resource相当于file-loader
        test: /\.(png|svg|jpg|jpeg|gif|woff|woff2|eot|ttf|otf)$/i,
        type: 'asset/resource',
        generator: {
          filename: 'assets/[name].[hash:8][ext]',
        },
      },
    ],
  },
  }
}
