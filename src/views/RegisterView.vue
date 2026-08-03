<template>
  <div style="max-width: 400px; margin: 50px auto;">
    <h2>注册</h2>
    <el-input v-model="username" placeholder="用户名" style="margin-bottom: 10px;" />
    <el-input v-model="password" type="password" placeholder="密码" style="margin-bottom: 10px;" />
    <el-input v-model="name" placeholder="姓名" style="margin-bottom: 10px;" />
    <el-input v-model="className" placeholder="班级" style="margin-bottom: 10px;" />
    <el-button type="primary" @click="handleRegister">注册</el-button>
    <el-button @click="$router.push('/login')">去登录</el-button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import request from '../utils/request'

const router = useRouter()
const username = ref('')
const password = ref('')
const name = ref('')
const className = ref('')

function handleRegister() {
    request.post('/api/students/register', {
        username: username.value,
        password: password.value,
        name: name.value,
        className: className.value
    }).then(res => {
        alert(res)
        if (res === '注册成功') {
            router.push('/login')
        }
    }).catch(() => {
        alert('注册失败')
    })
}
</script>