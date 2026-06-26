import type { PageDomain, BaseEntity } from "../common";

/** 作品信息返回对象 (View Object) */
export interface WorkVO {
  workId: number;
  workName: string;
  introduction: string;
  state: number;
  createTime: string;
  workCategoryId: number;
  // 这里不继承 PageDomain，因为它不是用来查询的，是用来显示的
}
export type WorkQueryParams = Partial<WorkVO> & PageDomain;
