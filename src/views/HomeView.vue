<script setup>
import { ref } from 'vue'

const tableData = ref([
  { name: '张三', username: 'zhangsan', className: '软件工程2101' },
  { name: '李四', username: 'lisi', className: '计算机科学2102' },
])
const form = ref({
  name: '',
  username: '',
  className: '默认班级',
})
const dialogVisible = ref(false)

function submitForm() {
  alert(`你提交了：${form.value.name}（${form.value.username}）`)
}
</script>

<template>
  <div>
    <h2>学生列表</h2>
    <el-table :data="tableData" border style="width: 100%">
      <el-table-column prop="name" label="姓名" />
      <el-table-column prop="username" label="用户名" />
      <el-table-column prop="className" label="班级" />
    </el-table>
  </div>
      <h2 style="margin-top: 30px;">注册新学生</h2>
    <el-form :model="form" label-width="80px">
      <el-form-item label="姓名">
        <el-input v-model="form.name" placeholder="请输入姓名" />
      </el-form-item>
      <el-form-item label="用户名">
        <el-input v-model="form.username" placeholder="请输入用户名" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="submitForm">提交</el-button>
      </el-form-item>
    </el-form>
        <el-button type="success" @click="dialogVisible = true">打开对话框</el-button>

    <el-dialog v-model="dialogVisible" title="提示">
      <p>这是一个对话框的内容</p>
    </el-dialog>
</template>