import request from '@/config/axios'

// 视频类型 VO
export interface TypeVO {
  id: number // 类型ID
  parentId: number // 父级分类ID
  name: string // 分类名称
  path: string // 分类路径
  code: string // 分类编码
  sort: number // 分类排序
  status: number // 分类状态
  icon: string // 分类图标
  cover: string // 分类封面
  extendClass: string // 扩展分类
  extendArea: string // 扩展地区
  extendLang: string // 扩展语言
  extendYear: string // 扩展年代
}

// 视频类型 API
export const TypeApi = {
  // 查询视频类型列表
  getTypeList: async (params) => {
    return await request.get({ url: `/vod/type/list`, params })
  },

  // 查询视频类型详情
  getType: async (id: number) => {
    return await request.get({ url: `/vod/type/get?id=` + id })
  },

  // 新增视频类型
  createType: async (data: TypeVO) => {
    return await request.post({ url: `/vod/type/create`, data })
  },

  // 修改视频类型
  updateType: async (data: TypeVO) => {
    return await request.put({ url: `/vod/type/update`, data })
  },

  // 删除视频类型
  deleteType: async (id: number) => {
    return await request.delete({ url: `/vod/type/delete?id=` + id })
  },

  // 导出视频类型 Excel
  exportType: async (params) => {
    return await request.download({ url: `/vod/type/export-excel`, params })
  },
}
