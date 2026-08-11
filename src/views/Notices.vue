<template>
  <div style="max-width: 800px; margin: 30px auto;">
    <h2>公告列表</h2>
    <el-table :data="notices" border style="width: 100%">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="title" label="标题" />
      <el-table-column prop="content" label="内容" />
      <el-table-column prop="createTime" label="发布时间" />
    </el-table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import request from '../utils/request'

const notices = ref([])

onMounted(() => {
    request.get('/api/notices/all').then(data => {
        notices.value = data
    }).catch(() => {
        alert('获取公告失败，请先登录')
    })
})
</script>