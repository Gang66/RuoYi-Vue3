/*
 * @FilePath: \RuoYi-Vue3\src\api\work\index.ts
 * @Author: DMG
 * @Date: 2026-04-24 21:43:07
 * @LastEditTime: 2026-04-24 21:51:21
 * @LastEditors: DMG
 * @description:
 */
import { TableDataInfo } from "@/types";
import { WorkQueryParams, WorkVO } from "@/types/api/index-bak";
import request from "@/utils/request";
// 查询工作列表
export function worklist(
  query: WorkQueryParams,
): Promise<TableDataInfo<WorkVO[]>> {
  return request({
    url: "/work/list",
    method: "get",
    params: query,
  });
}
