/*
 * @FilePath: \RuoYi-Vue3\src\types\api\index.ts
 * @Author: DMG
 * @Date: 2026-03-31 21:18:15
 * @LastEditTime: 2026-04-24 21:48:40
 * @LastEditors: DMG
 * @description:
 */
/**
 * API 类型统一导出
 */
export * from "./common";

// 登录模块
export * from "./login";
export * from "./menu";

// System 模块
export * from "./system/user";
export * from "./system/role";
export * from "./system/menu";
export * from "./system/dept";
export * from "./system/post";
export * from "./system/dict";
export * from "./system/config";
export * from "./system/notice";

// monitor 模块
export * from "./monitor/cache";
export * from "./monitor/job";
export * from "./monitor/jobLog";
export * from "./monitor/logininfor";
export * from "./monitor/operlog";
export * from "./monitor/online";
// 工作模块
export * from "./work/work";

// 代码生成模块
export * from "./tool/gen";
