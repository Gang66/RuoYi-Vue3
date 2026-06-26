<!--
 * @FilePath: \RuoYi-Vue3\src\views\work\index.vue
 * @Author: DMG
 * @Date: 2026-06-26 09:14:45
 * @LastEditTime: 2026-06-26 10:49:09
 * @LastEditors: DMG
 * @description: 
-->
<template>
  <PageLayout>
    <el-button @click="handleEvent(null, 2)" type="primary">新增</el-button>
    <el-table :data="tableData" style="width: 100%" border stripe>
      <el-table-column
        type="index"
        label="序号"
        center
        width="80"
        align="center" />
      <el-table-column prop="workName" label="工作名称" center align="center" />
      <el-table-column prop="introduction" label="说明" align="center" />
      <el-table-column prop="state" label="状态" align="center">
        <template #default="{ row }">
          <el-tag :type="handleStateChangeStyle(row)">{{
            handleStateChange(row)
          }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="createTime" label="时间" align="center" />
      <el-table-column prop="createTime" label="操作" align="center">
        <template #default="{ row }">
          <el-button @click="handleEvent(row, 1)" type="success"
            >查看</el-button
          >

          <el-button @click="handleEvent(row, 3)" type="primary"
            >修改</el-button
          >
          <el-button @click="handleEvent(row, 4)" type="danger">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
  </PageLayout>
  <AddDialog v-model:visible="dialogVisible" :form="currentRow" />
</template>

<script setup lang="ts" name="work">
import { worklist } from "@/api/work/index";
import { WorkVO } from "@/types";
import AddDialog from "@/views/work/add.vue";

const tableData = ref<WorkVO[]>([]);
const dialogVisible = ref(false);
const form = ref<WorkVO>({
  workId: 0,
  workName: "",
  introduction: "",
  state: 0,
  createTime: "",
  workCategoryId: 0,
});
const currentRow = ref<WorkVO>({
  workId: 0,
  workName: "",
  introduction: "",
  state: 0,
  createTime: "",
  workCategoryId: 0,
  type: 0,
});
const getWorkList = async () => {
  const { data } = await worklist(form.value);
  console.log(data);
  tableData.value = data;
};
getWorkList();

const handleStateChange = (row: WorkVO) => {
  // 处理状态变化的逻辑
  return row.state === 1 ? "待提交" : "已提交";
};
const handleStateChangeStyle = (row: WorkVO) => {
  // 处理状态变化的样式逻辑
  return row.state === 1 ? "warning" : "success";
};
/** 处理事件
 * @param row 当前行数据
 * @param type 事件类型 1查看 2新增 3修改 4删除
 */
const handleEvent = (row: WorkVO, type: number) => {
  currentRow.value = { ...row, type };
  // 处理事件的逻辑
  switch (type) {
    case 1:
      console.log("查看", row);
      dialogVisible.value = true;
      break;
    case 2:
      console.log("新增", row);
      dialogVisible.value = true;
      break;
    case 3:
      console.log("修改", row);
      dialogVisible.value = true;
      break;
    case 4:
      console.log("删除", row);
      break;
    default:
      break;
  }
};
</script>

<style lang="scss" scoped></style>
