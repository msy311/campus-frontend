<template>
  <div style="max-width: 400px; margin: 50px auto;">
    <h2>登录</h2>
    <el-input v-model="username" placeholder="用户名" style="margin-bottom: 10px;" />
    <el-input v-model="password" type="password" placeholder="密码" style="margin-bottom: 10px;" />
    <el-button type="primary" @click="handleLogin">登录</el-button>
    <el-button @click="$router.push('/register')">去注册</el-button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import request from '../utils/request'

const router = useRouter()
const username = ref('')
const password = ref('')

function handleLogin() {
    request.post('/api/students/login', {
        username: username.value,
        password: password.value
    }).then(res => {
        if (res.includes('Token:')) {
            const token = res.split('Token: ')[1]
            localStorage.setItem('token', token)
            alert('登录成功')
            router.push('/')
        } else {
            alert(res)
        }
    }).catch(() => {
        alert('登录失败')
    })
}
</script>