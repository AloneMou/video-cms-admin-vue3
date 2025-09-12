import request from '@/config/axios'

// 视频分类 VO
export interface ClassifyVO {
  name: string // 标签名称
  sort: number // 排序
  status: number // 状态
}

// 视频分类 API
export const ClassifyApi = {
  // 查询视频分类分页
  getClassifyPage: async (params: any) => {
    return await request.get({ url: `/vod/classify/page`, params })
  },

  // 查询视频分类详情
  getClassify: async (id: number) => {
    return await request.get({ url: `/vod/classify/get?id=` + id })
  },

  // 新增视频分类
  createClassify: async (data: ClassifyVO) => {
    return await request.post({ url: `/vod/classify/create`, data })
  },

  // 修改视频分类
  updateClassify: async (data: ClassifyVO) => {
    return await request.put({ url: `/vod/classify/update`, data })
  },

  // 删除视频分类
  deleteClassify: async (id: number) => {
    return await request.delete({ url: `/vod/classify/delete?id=` + id })
  },

  // 导出视频分类 Excel
  exportClassify: async (params) => {
    return await request.download({ url: `/vod/classify/export-excel`, params })
  },
}
