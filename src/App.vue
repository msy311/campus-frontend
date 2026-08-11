<script setup>
import { ref } from 'vue'

const message = ref('我是圣尧，这是我的第一个Vue页面')

function sayHello() {
  alert('你好，校园智慧系统！')
}
</script>

<template>
  <div>
   <nav>
    <RouterLink to="/">首页</RouterLink> |
    <RouterLink to="/about">关于我们</RouterLink> |
    <RouterLink to="/login">登录</RouterLink> |
    <RouterLink to="/register">注册</RouterLink>|
    <RouterLink to="/courses">课程</RouterLink> |
    <RouterLink to="/scores">成绩</RouterLink> |
    <RouterLink to="/my-enrollments">我的选课</RouterLink> |
    <RouterLink to="/notices">公告</RouterLink> |
    <RouterLink to="/admin">后台管理</RouterLink> |
   </nav>

    <RouterView />
  </div>
</template>