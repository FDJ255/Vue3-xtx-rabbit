import { defineStore } from 'pinia'
import { ref } from 'vue'
import { LayoutAPIs } from '@/apis/index'
import type { CategoryNavType } from '@/types/index'

const useCategoryStore = defineStore('category', () => {
  // 存储导航分类
  const categoryNav = ref<CategoryNavType[]>()

  // 获取导航分类
  const getCategoryHead = async (): Promise<void> => {
    const res = await LayoutAPIs.getCategoryHead()
    categoryNav.value = res.result
  }

  return {
    categoryNav,
    getCategoryHead,
  }
})

export default useCategoryStore

/*
========================================================
    1. 步骤1: 调用API方法 LayoutAPIs.getCategoryHead()
    这行代码不会立即返回数据，而是返回一个 Promise对象
      （1）这个Promise对象表示一个"未来会得到结果"的承诺
      （2）Promise对象有三种状态：
          pending（进行中）：正在请求数据
          fulfilled（已完成）：请求成功，有结果
          rejected（已失败）：请求出错

    2. 步骤2: 使用await等待结果 await LayoutAPIs.getCategoryHead()
      （1）await 关键字告诉JavaScript："请等待这个Promise完成"
      （2）在等待期间，函数会暂停执行（不会阻塞整个程序）
      （3）当Promise完成（成功或失败）后，await 会获取Promise的结果值

*/

/*
=======================================================
为什么需要同时使用Promise和await？
1. API方法返回Promise：
（1）API调用是异步的，需要时间等待网络响应
（2）JavaScript使用Promise来处理这种异步操作
（3）所以API方法必须返回Promise

2.函数使用await：
（1）在使用API的函数中，我们需要等待异步操作完成
（2）await 让我们可以以同步的方式编写异步代码
（3）这样代码更易读，逻辑更清晰
*/

/*
=======================================================
void vs Promise<void> 的区别

1. void:
用于标记同步函数并不返回任何值，调用者只需要知道函数完成
例如：
function doSomething(): void {
  console.log("hello")
}


2. Promise:
（1）如果调用者只需要知道异步函数完成了，Promise<void> 是合适的
（2）如果调用者需要获取数据，应该返回相应的类型
（3）如果函数有多个职责（获取数据、更新状态、返回数据），应该考虑拆分
例如：
async function doSomethingAsync(): Promise<void> {
console.log("hello")
}

总结：使用 Promise<void> 或 :void 主要取决于函数是否需要返回值或只需更新数据(只完成内部操作)
*/
