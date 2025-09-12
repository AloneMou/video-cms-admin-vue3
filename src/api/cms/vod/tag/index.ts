import request from '@/config/axios'

// 视频标签 VO
export interface TagVO {
  name: string // 标签名称
  sort: number // 排序
  status: number // 状态
}

// 视频标签 API
export const TagApi = {
  // 查询视频标签分页
  getTagPage: async (params: any) => {
    return await request.get({ url: `/vod/tag/page`, params })
  },

  // 查询视频标签详情
  getTag: async (id: number) => {
    return await request.get({ url: `/vod/tag/get?id=` + id })
  },

  // 新增视频标签
  createTag: async (data: TagVO) => {
    return await request.post({ url: `/vod/tag/create`, data })
  },

  // 修改视频标签
  updateTag: async (data: TagVO) => {
    return await request.put({ url: `/vod/tag/update`, data })
  },

  // 删除视频标签
  deleteTag: async (id: number) => {
    return await request.delete({ url: `/vod/tag/delete?id=` + id })
  },

  // 导出视频标签 Excel
  exportTag: async (params) => {
    return await request.download({ url: `/vod/tag/export-excel`, params })
  },
}
