<template>
  <div style="padding: 12px">
    <div>
      <el-select v-model="form.address" class="ele-fluid">
        <el-option value="1" label="地点一" />
        <el-option value="2" label="地点二" />
      </el-select>
    </div>
    <div style="margin-top: 20px">
      <el-input-number
        v-model="form.sortNumber"
        controls-position="right"
        class="ele-fluid"
      />
    </div>
    <div style="margin-top: 20px">
      <el-date-picker
        v-model="form.birthday"
        value-format="YYYY-MM-DD"
        class="ele-fluid"
      />
    </div>
  </div>
</template>

<script setup>
  import { reactive } from 'vue';

  const form = reactive({
    address: '',
    sortNumber: 0,
    birthday: ''
  });
</script>
