<script setup>
import { ref } from 'vue'

const message = ref('我是圣尧，这是我的第一个Vue页面')

function sayHello() {
  alert('你好，校园智慧系统！')
}
</script>

<template>
  <div>
    <h1>{{ message }}</h1>
    <button @click="sayHello">点我打招呼</button>
  </div>
</template>