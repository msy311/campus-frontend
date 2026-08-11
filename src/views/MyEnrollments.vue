<template>
  <div style="max-width: 800px; margin: 30px auto;">
    <h2>我的选课</h2>
    <el-table :data="enrollments" border style="width: 100%">
  <el-table-column prop="course_id" label="课程ID" width="80" />
  <el-table-column prop="course_name" label="课程名" />
  <el-table-column prop="course_teacher" label="授课老师" />
  <el-table-column prop="course_classroom" label="教室" />
  <el-table-column prop="enroll_time" label="选课时间" />
  <el-table-column label="操作" width="100">
    <template #default="scope">
      <el-button size="small" type="danger" @click="handleDrop(scope.row.course_id)">
        退课
      </el-button>
    </template>
  </el-table-column>
</el-table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import request from '../utils/request'

const enrollments = ref([])

onMounted(() => {
    loadEnrollments()
})

function loadEnrollments() {
    request.get('/api/enrollments/my').then(data => {
        enrollments.value = data
    }).catch(() => {
        alert('获取选课列表失败，请先登录')
    })
}

function handleDrop(courseId) {
    request.delete('/api/enrollments/drop/' + courseId).then(res => {
        alert(res)
        loadEnrollments()
    }).catch(() => {
        alert('退课失败')
    })
}
</script>