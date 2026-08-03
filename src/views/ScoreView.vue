<template>
  <div style="max-width: 800px; margin: 30px auto;">
    <h2>我的成绩</h2>
    <el-table :data="scores" border style="width: 100%">
      <el-table-column prop="courseId" label="课程ID" width="80" />
      <el-table-column prop="score" label="成绩" />
      <el-table-column prop="examTime" label="考试时间" />
    </el-table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import request from '../utils/request'

const scores = ref([])

onMounted(async () => {
    try {
        const student = await request.get('/api/students/me')
        const data = await request.get('/api/scores/student/' + student.id)
        scores.value = data
    } catch (e) {
        alert('获取成绩失败，请先登录')
    }
})
</script>