<!--
 * @FilePath: \RuoYi-Vue3\src\views\work\add.vue
 * @Author: DMG
 * @Date: 2026-06-26 10:12:29
 * @LastEditTime: 2026-06-26 11:19:52
 * @LastEditors: DMG
 * @description: 
-->
<template>
  <div class="add-dialog">
    <el-dialog
      v-model="dialogVisible"
      :title="title"
      width="700"
      :before-close="handleClose">
      <el-form
        :model="formData"
        :rules="rules"
        ref="formRef"
        label-width="80px">
        <el-form-item label="工作名称" prop="name">
          <el-col :span="24">
            <el-input
              :disabled="currentType === 1"
              v-model="formData.workName"
              placeholder="请输入工作名称" />
          </el-col>
        </el-form-item>
        <el-form-item label="说明" prop="introduction">
          <el-col :span="24">
            <el-input
              :disabled="currentType === 1"
              v-model="formData.introduction"
              type="textarea"
              placeholder="请输入说明" />
          </el-col>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="handleClose">取消</el-button>
          <el-button type="primary" @click="confirmDialog(0)"> 保存 </el-button>
          <el-button type="primary" @click="confirmDialog(1)"> 提交 </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { WorkVO } from "@/types";
import { formatDate, formatTime } from "@/utils";
import { ElMessageBox } from "element-plus";
import type { FormInstance, FormRules } from "element-plus";
const dialogVisible = defineModel<boolean>("visible");
const props = defineProps<{
  form?: WorkVO;
}>();
const title = computed(() =>
  props.form.type === 1 ? "查看" : props.form.type === 2 ? "新增" : "修改",
);
const formData = ref<WorkVO>({});
const currentType = computed(() => props.form.type);
const formRef = ref();
// 表单校验规则
const rules = reactive({
  name: [{ required: true, message: "工作名称不能为空", trigger: "blur" }],
  introduction: [{ required: true, message: "说明不能为空", trigger: "blur" }],
});
watch(
  () => props.form,
  (val: WorkVO) => {
    if (!val) return;
    Object.assign(formData.value, val);
    console.log("formData", formData.value);
  },
  {
    immediate: true,
    deep: true,
  },
);

const confirmDialog = (type: number) => {
  ElMessageBox.confirm(`确定要${type === 0 ? "保存" : "提交"}吗？`)
    .then(() => {
      formData.value.createTime = formatDate(new Date());
      if (type === 0) {
        // 保存
        formData.value.state = 1;
      } else if (type === 1) {
        // 提交
        formData.value.state = 0;
      }
      console.log("提交数据", formData.value);
      handleClose();
    })
    .catch(() => {});
};
const resetForm = (formEl: any) => {
  if (!formEl) return;
  formEl.resetFields();
};
const handleClose = () => {
  dialogVisible.value = false;
  resetForm(formRef.value);
};
</script>

<style lang="scss" scoped></style>
