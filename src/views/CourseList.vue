<template>
  <div style="max-width: 800px; margin: 30px auto;">
    <h2>课程列表</h2>
    <el-table :data="courses" border style="width: 100%">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="name" label="课程名" />
      <el-table-column prop="teacher" label="授课老师" />
      <el-table-column prop="classroom" label="教室" />
      <el-table-column prop="capacity" label="课容量" />
      <el-table-column prop="enrolled" label="已选人数" />
      <el-table-column label="操作" width="100">
        <template #default="scope">
          <el-button
            v-if="scope.row.isEnrolled"
            size="small"
            type="danger"
            @click="handleDrop(scope.row.id)"
          >
            已选
          </el-button>
          <el-button
            v-else
            size="small"
            type="primary"
            @click="handleEnroll(scope.row.id)"
          >
            选课
          </el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import request from '../utils/request'

const courses = ref([])

onMounted(() => {
    loadCourses()
})

function loadCourses() {
    request.get('/api/courses/all').then(data => {
        courses.value = data
    }).catch(() => {
        alert('获取课程列表失败，请先登录')
    })
}

function handleEnroll(courseId) {
    request.post('/api/enrollments/enroll', { courseId: courseId }).then(res => {
        alert(res)
        loadCourses()
    }).catch(() => {
        alert('选课失败')
    })
}

function handleDrop(courseId) {
    request.delete('/api/enrollments/drop/' + courseId).then(res => {
        alert(res)
        loadCourses()
    }).catch(() => {
        alert('退课失败')
    })
}
</script>