import path from 'path'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'

// vueDevTools插件 —— 开发环境调试工具
import vueDevTools from 'vite-plugin-vue-devtools'

// Element-Plus组件库按需导入依赖
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

// vitejs/plugin-legacy 插件 —— 处理 JavaScript 兼容性
import legacy from '@vitejs/plugin-legacy'

// vite-plugin-html 插件 —— 压缩HTML文件
import { createHtmlPlugin } from 'vite-plugin-html'

// vite-plugin-imagemin 插件 —— 压缩图片
import viteImagemin from 'vite-plugin-imagemin'

// vite-plugin-pwa 插件 —— PWA插件离线访问
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // 根据当前加载的模式获取环境变量
  const env = loadEnv(mode, process.cwd())

  return {
    // 插件
    plugins: [
      vue(),
      vueDevTools(),

      //通过unplugin-vue-components 和 unplugin-auto-import这两款插件实现Element-Plus组件库按需导入同时自动导入(无需手动编写导入)
      AutoImport({
        resolvers: [ElementPlusResolver()],
      }),
      Components({
        resolvers: [
          // 1.配置ElementPlus采用sass样式配色系统
          ElementPlusResolver({ importStyle: 'sass' }),
        ],
      }),

      // vitejs/plugin-legacy 插件 —— 处理 JavaScript 兼容性
      legacy({
        targets: ['defaults', 'not IE 11'], // 支持所有现代浏览器 与 不支持 IE 11
        additionalLegacyPolyfills: ['regenerator-runtime/runtime'], // 额外的 polyfills —— 用于支持 async/await 语法
      }),

      // vite-plugin-html 插件 —— 压缩HTML文件
      createHtmlPlugin({
        minify: {
          collapseWhitespace: true,
          keepClosingSlash: true,
          removeComments: true,
          removeRedundantAttributes: true,
          removeScriptTypeAttributes: true,
          removeStyleLinkTypeAttributes: true,
          useShortDoctype: true,
          minifyCSS: true,
          minifyJS: true,
        },
      }),

      // vite-plugin-imagemin 插件 —— 压缩图片
      viteImagemin({
        // PNG 无损压缩
        optipng: {
          optimizationLevel: 7, // 0-7，7是最高级别
        },

        // JPEG 无损压缩
        mozjpeg: {
          quality: 100, // 设置为100保持原始质量
          progressive: true,
        },
      }),

      // vite-plugin-pwa 插件 —— PWA插件离线访问
      VitePWA({
        registerType: 'autoUpdate',
        workbox: {
          globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/.*\.(?:png|jpg|jpeg|svg|gif)$/,
              handler: 'CacheFirst',
              options: {
                cacheName: 'image-cache',
                expiration: {
                  maxEntries: 100,
                  maxAgeSeconds: 30 * 24 * 60 * 60, // 30 days
                },
              },
            },
            {
              urlPattern: /^https:\/\/.*\.(?:js|css)$/,
              handler: 'StaleWhileRevalidate',
              options: {
                cacheName: 'static-resources',
                expiration: {
                  maxEntries: 100,
                  maxAgeSeconds: 7 * 24 * 60 * 60, // 7 days
                },
              },
            },
            {
              urlPattern: /^https:\/\/.*\/api\//,
              handler: 'NetworkFirst',
              method: 'GET',
              options: {
                cacheName: 'api-cache',
                expiration: {
                  maxEntries: 100,
                  maxAgeSeconds: 24 * 60 * 60, // 1 day
                },
                networkTimeoutSeconds: 10,
              },
            },
            {
              urlPattern: /^https:\/\/.*\/api\//,
              handler: 'NetworkOnly',
              method: 'POST',
              options: {
                cacheName: 'api-post',
              },
            },
            {
              urlPattern: /./,
              handler: 'NetworkFirst',
              options: {
                cacheName: 'other-pages',
                expiration: {
                  maxEntries: 50,
                  maxAgeSeconds: 24 * 60 * 60, // 1 day
                },
              },
            },
          ],
        },
      }),
    ],

    // 别名路径联想 —— Vite 构建工具用的,@ 指向当前项目下src目录
    resolve: {
      alias: {
        '@': path.resolve('./src'),
      },
    },

    // 按需导入时自定义主题 —— 自动导入(无需手动编写导入)定制化样式文件进行样式覆盖。
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@use "@/styles/element/index.scss" as *; @use "@/styles/var.scss" as *;`,
          // 配置Sass输出样式
          charset: false,
        },
      },
    },

    // 代理请求(vite脚手架本身就是一个微型服务器) —— 解决开发环境跨域问题
    server: {
      proxy: {
        '/dev': {
          target: env.VITE_BASE_URL,
          changeOrigin: true, // 允许改变请求源
          rewrite: path => path.replace(/^\/dev/, ''), // 将/dev 替换为空
        },
      },
    },

    // 打包项目 —— 构建配置
    build: {
      // 小于 4KB 的图片转为 base64
      assetsInlineLimit: 4 * 1024, // 4KB

      // 自动清空输出目录
      emptyOutDir: true,

      // 生产环境开启 SourceMap —— 用于映射压缩/转换后的代码与源代码的文件
      sourcemap: true,

      rollupOptions: {
        output: {
          // 入口文件输出路径
          entryFileNames: 'js/[name]-[hash].js',

          // chunk 文件输出路径
          chunkFileNames: 'js/comnents/[name]-[hash].js',

          // 资源文件输出路径（如图片、字体等）
          assetFileNames: assetInfo => {
            // 根据资源类型分别放入不同文件夹
            const name = assetInfo.name || ''
            let extType = name.split('.').at(1) //获取文件后缀名
            if (/png|jpe?g|svg|gif|tiff|bmp|ico/i.test(extType as string)) {
              extType = 'images'
            } else if (/woff|woff2|ttf|otf|eot/i.test(extType as string)) {
              extType = 'fonts'
            } else if (/mp4|webm|ogg|mp3|wav|flac|aac/i.test(extType as string)) {
              // 处理音频和视频文件
              return 'medias'
            }
            return `${extType}/[name]-[hash][extname]`
          },
        },
      },
      // 其他构建配置
    },

    // 缓存编译结果
    optimizeDeps: {
      // 只包含需要预构建的核心依赖
      include: ['vue', 'vue-router', 'element-plus', 'axios'],
    },
  }
})
