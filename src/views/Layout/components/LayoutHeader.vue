<script setup lang="ts">
import { useLoginStore } from '@/stores/index'
import { useRouter } from 'vue-router'

const LoginStore = useLoginStore()
const router = useRouter()

// 退出登录
const confirm = () => {
  LoginStore.clearLogin()
  router.push('/')
}
</script>

<template>
  <nav class="app-topnav">
    <div class="container">
      <ul>
        <template v-if="LoginStore.userInfomation?.token">
          <li>
            <a href="javascript:;">
              <i class="iconfont icon-user"></i>{{ LoginStore.userInfomation.nickname }}
            </a>
          </li>
          <li>
            <el-popconfirm
              title="确认退出吗?"
              confirm-button-text="确认"
              @confirm="confirm"
              cancel-button-text="取消"
            >
              <template #reference>
                <a href="javascript:;">退出登录</a>
              </template>
            </el-popconfirm>
          </li>
          <li><a href="javascript:;" @click="router.push('/member/order')">我的订单</a></li>
          <li><a href="javascript:;" @click="router.push('/member')">会员中心</a></li>
        </template>

        <template v-else>
          <li><a href="javascript:;" @click="router.push('/login')">请先登录</a></li>
          <li><a href="javascript:;">帮助中心</a></li>
          <li><a href="javascript:;">关于我们</a></li>
        </template>

      </ul>
    </div>
  </nav>
</template>

<style scoped lang="scss">
.app-topnav {
  background: #333;
  ul {
    display: flex;
    height: 53px;
    justify-content: flex-end;
    align-items: center;
    li {
      a {
        padding: 0 15px;
        color: #cdcdcd;
        line-height: 1;
        display: inline-block;

        i {
          font-size: 14px;
          margin-right: 2px;
        }

        &:hover {
          color: $xtxColor;
        }
      }

      ~ li {
        a {
          border-left: 2px solid #666;
        }
      }
    }
  }
}

.demo-progress .el-progress--line {
  margin-bottom: 15px;
  max-width: 600px;
}
</style>
