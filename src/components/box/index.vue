<!--
 * @FilePath: \RuoYi-Vue3\src\components\box\index.vue
 * @Author: DMG
 * @Date: 2026-06-26 09:44:01
 * @LastEditTime: 2026-06-26 09:48:00
 * @LastEditors: DMG
 * @description: 
-->
<template>
  <div class="page">
    <slot />
  </div>
</template>
<script lang="ts" setup></script>
<style scoped>
.page {
  height: 100%;
  padding: 20px;
  background: #f5f7fa;
  box-sizing: border-box;
  overflow: auto;
}
</style>
