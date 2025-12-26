<template>
  <div class="container">
    <h2>Danh sách Vùng Nguyên Liệu</h2>
    
    <button v-if="userRole === 'Admin'" class="btn-add"> + Thêm vùng mới </button>

    <table border="1" width="100%" style="border-collapse: collapse; margin-top: 15px;">
      <thead>
        <tr style="background-color: #f2f2f2;">
          <th>Mã vùng</th>
          <th>Tên vùng</th>
          <th>Diện tích (ha)</th>
          <th>Loại cây</th>
          <th>Năm trồng</th>
          <th>Chủ đất</th>
          <th>Trạng thái</th>
          <th v-if="userRole === 'Admin'">Thao tác</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="forest in forests" :key="forest.Id">
          <td>{{ forest.Code }}</td>
          <td>{{ forest.Name }}</td>
          <td>{{ forest.Area }}</td>
          <td>{{ forest.TreeType }}</td>
          <td>{{ forest.PlantYear }}</td>
          <td>{{ forest.OwnerName }}</td> <td>{{ forest.Status }}</td>
          <td v-if="userRole === 'Admin'">
            <button @click="editForest(forest.Id)">Sửa</button>
            <button @click="deleteForest(forest.Id)" style="color: red;">Xóa</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const forests = ref([]);
const userRole = localStorage.getItem('userRole'); // Lấy role đã lưu lúc login [cite: 25]

const loadData = async () => {
  try {
    const res = await axios.get('http://localhost:5000/api/forests');
    forests.value = res.data;
  } catch (error) {
    alert("Không thể tải dữ liệu vùng nguyên liệu!");
  }
};

onMounted(loadData);
</script>