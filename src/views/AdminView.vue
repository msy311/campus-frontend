<template>
  <div style="max-width: 1000px; margin: 30px auto;">
    <h2>管理员后台</h2>
    
    <el-tabs v-model="activeTab" type="border-card">
      <!-- 用户管理标签页 -->
      <el-tab-pane label="用户管理" name="users">
        <el-table :data="users" border style="width: 100%">
          <el-table-column prop="id" label="ID" width="60" />
          <el-table-column prop="username" label="用户名" />
          <el-table-column prop="roleId" label="角色ID" width="80" />
          <el-table-column label="操作" width="150">
            <template #default="scope">
              <el-button size="small" type="warning" @click="assignAdmin(scope.row.id)">
                设为管理员
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>

      <!-- 课程管理标签页 -->
      <el-tab-pane label="课程管理" name="courses">
        <el-button type="primary" @click="showAddCourseDialog = true" style="margin-bottom: 10px;">
          新增课程
        </el-button>
        <el-table :data="courses" border style="width: 100%">
          <el-table-column prop="id" label="ID" width="60" />
          <el-table-column prop="name" label="课程名" />
          <el-table-column prop="teacher" label="授课老师" />
          <el-table-column label="操作" width="150">
            <template #default="scope">
              <el-button size="small" type="danger" @click="handleDeleteCourse(scope.row.id)">
                删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>

        <!-- 新增课程对话框 -->
        <el-dialog v-model="showAddCourseDialog" title="新增课程" width="400px">
          <el-form :model="newCourse" label-width="80px">
            <el-form-item label="课程名">
              <el-input v-model="newCourse.name" />
            </el-form-item>
            <el-form-item label="授课老师">
              <el-input v-model="newCourse.teacher" />
            </el-form-item>
            <el-form-item label="教室">
              <el-input v-model="newCourse.classroom" />
            </el-form-item>
            <el-form-item label="课容量">
              <el-input-number v-model="newCourse.capacity" :min="1" :max="100" />
            </el-form-item>
          </el-form>
          <template #footer>
            <el-button @click="showAddCourseDialog = false">取消</el-button>
            <el-button type="primary" @click="handleAddCourse">确认新增</el-button>
          </template>
        </el-dialog>
      </el-tab-pane>

      <!-- 成绩录入标签页 -->
      <el-tab-pane label="成绩录入" name="scores">
        <el-form :model="newScore" label-width="100px" style="max-width: 400px;">
          <el-form-item label="学生ID">
            <el-input-number v-model="newScore.studentId" :min="1" />
          </el-form-item>
          <el-form-item label="课程ID">
            <el-input-number v-model="newScore.courseId" :min="1" />
          </el-form-item>
          <el-form-item label="成绩">
            <el-input-number v-model="newScore.score" :min="0" :max="100" :precision="1" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleAddScore">录入成绩</el-button>
          </el-form-item>
        </el-form>
      </el-tab-pane>

      <!-- 公告发布标签页 -->
      <el-tab-pane label="公告发布" name="notices">
        <el-form :model="newNotice" label-width="80px" style="max-width: 500px;">
          <el-form-item label="标题">
            <el-input v-model="newNotice.title" />
          </el-form-item>
          <el-form-item label="内容">
            <el-input v-model="newNotice.content" type="textarea" :rows="4" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleAddNotice">发布公告</el-button>
          </el-form-item>
        </el-form>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import request from '../utils/request'

const activeTab = ref('users')

// 用户管理
const users = ref([])
function loadUsers() {
    request.get('/api/users/all').then(data => {
        users.value = data
    })
}
function assignAdmin(userId) {
    request.put('/api/users/' + userId + '/role?roleId=2').then(res => {
        alert(res)
        loadUsers()
    })
}

// 课程管理
const courses = ref([])
const showAddCourseDialog = ref(false)
const newCourse = reactive({ name: '', teacher: '', classroom: '', capacity: 30 })
function loadCourses() {
    request.get('/api/courses/all').then(data => {
        courses.value = data
    })
}
function handleAddCourse() {
    request.post('/api/courses/add', newCourse).then(res => {
        alert(res)
        showAddCourseDialog.value = false
        Object.assign(newCourse, { name: '', teacher: '', classroom: '', capacity: 30 })
        loadCourses()
    })
}
function handleDeleteCourse(id) {
    request.delete('/api/courses/delete/' + id).then(res => {
        alert(res)
        loadCourses()
    })
}

// 成绩录入
const newScore = reactive({ studentId: null, courseId: null, score: null })
function handleAddScore() {
    request.post('/api/scores/save', newScore).then(res => {
        alert(res)
        Object.assign(newScore, { studentId: null, courseId: null, score: null })
    })
}

// 公告发布
const newNotice = reactive({ title: '', content: '' })
function handleAddNotice() {
    request.post('/api/notices/publish', newNotice).then(res => {
        alert(res)
        Object.assign(newNotice, { title: '', content: '' })
    })
}

onMounted(() => {
    loadUsers()
    loadCourses()
})
</script>