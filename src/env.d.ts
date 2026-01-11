// 告诉 TypeScript 编译器引入 Vite 提供的类型定义文件
// 目的：
// 1. 让它能理解 Vite 的特殊功能。如环境变量、全局变量等
// 2. 专门用来告诉 TypeScript 如何处理 Vite 特殊语法的。没有这个文件，很多 Vite 特有的代码都会被 TypeScript 报错。
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BASE_URL: string
  readonly VITE_APP_TITLE: string
  readonly VITE_APP_VERSION: string
  readonly VITE_APP_TIMEOUT: string
  // 在这里添加其他环境变量的类型声明
}

// 扩展全局的 ImportMeta 接口
interface ImportMeta {
  readonly env: ImportMetaEnv
}
