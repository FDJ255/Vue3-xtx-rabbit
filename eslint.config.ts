import { globalIgnores } from 'eslint/config'
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import pluginVue from 'eslint-plugin-vue'
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting'

// ESLint 配置文件 - Vue3 + TypeScript 项目
// 此配置文件定义了项目的代码规范，确保代码风格一致性和质量

// 定义需要检查的文件类型
// 包含所有 TypeScript、Vue 和相关文件
const filesToLint = ['**/*.{ts,mts,tsx,vue}']

// 定义需要忽略的文件和目录
// 这些目录通常包含生成的文件或测试覆盖率报告，不需要进行代码规范检查
const ignores = ['**/dist/**', '**/dist-ssr/**', '**/coverage/**', '**/node_modules/**']

// Vue 官方推荐的 ESLint 配置
// 包含 Vue 项目的基本规则和建议
const vueEssentialRules = pluginVue.configs['flat/essential']

// TypeScript 的 ESLint 配置
// 包含 TypeScript 相关的规则和建议，帮助保持代码类型安全
const typescriptRecommendedRules = vueTsConfigs.recommended

// Prettier 集成配置
// 跳过 ESLint 的格式化规则，避免与 Prettier 冲突
// 这样可以使用 Prettier 进行代码格式化，而 ESLLint 专注于代码质量和风格
const prettierIntegration = skipFormatting

// 导出 ESLint 配置
// 使用 defineConfigWithVueTs 函数整合所有配置
export default defineConfigWithVueTs(
  {
    name: 'app/files-to-lint',
    files: filesToLint,
  },

  // 设置全局忽略规则
  globalIgnores(ignores),

  // 应用 Vue 基础规则
  vueEssentialRules,
  
  // 应用 TypeScript 推荐规则
  typescriptRecommendedRules,
  
  // 集成 Prettier
  prettierIntegration,
)
