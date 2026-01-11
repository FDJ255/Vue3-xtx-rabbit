import { ref, reactive, toRaw } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import useLoginStore from '@/stores/components/loginStore'
import 'element-plus/es/components/message/style/css'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'

// 表单数据类型接口
interface RuleForm {
  account: string
  password: string
  agree: boolean
}

export function useLogin() {
  const router = useRouter()

  const LoginStore = useLoginStore()

  // 绑定表单组件实例
  const ruleFormRef = ref<FormInstance>()

  // 表单数据
  const ruleForm = reactive<RuleForm>({
    account: '',
    password: '',
    agree: false,
  })

  // 校验规则 —— 自定义校验规则
  const rules = reactive<FormRules<RuleForm>>({
    account: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
    password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
    agree: [
      {
        validator: (rule, val, callback) => {
          if (val !== true) {
            callback(new Error('请同意勾选协议'))
          } else {
            callback()
          }
        },
      },
    ],
  })

  // 提交表单数据
  const submitForm = (formEl: FormInstance | undefined) => {
    if (!formEl) return
    formEl.validate(async valid => {
      // 组件实例整体指标通过才能登录
      if (valid) {
        await LoginStore.PostLogin(toRaw(ruleForm))
        ElMessage({
          message: '登录成功',
          type: 'success',
        })
        router.push('/')
      } else {
        console.log('登录失败!')
      }
    })
  }

  return {
    ruleForm,
    ruleFormRef,
    rules,
    submitForm,
  }
}
