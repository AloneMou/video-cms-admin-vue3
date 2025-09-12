import request from '@/config/axios'

// 视频采集配置 VO
export interface CollectVO {
  name: string // 名称
  url: string // 采集接口
  master: boolean // 是否为主配置
  status: number // 状态
  filterYears: string // 过滤年份
}

// 视频采集配置 API
export const CollectApi = {
  // 查询视频采集配置分页
  getCollectPage: async (params: any) => {
    return await request.get({ url: `/vod/collect/page`, params })
  },

  // 查询视频采集配置详情
  getCollect: async (id: number) => {
    return await request.get({ url: `/vod/collect/get?id=` + id })
  },

  // 新增视频采集配置
  createCollect: async (data: CollectVO) => {
    return await request.post({ url: `/vod/collect/create`, data })
  },

  // 修改视频采集配置
  updateCollect: async (data: CollectVO) => {
    return await request.put({ url: `/vod/collect/update`, data })
  },

  // 删除视频采集配置
  deleteCollect: async (id: number) => {
    return await request.delete({ url: `/vod/collect/delete?id=` + id })
  },

  // 导出视频采集配置 Excel
  exportCollect: async (params) => {
    return await request.download({ url: `/vod/collect/export-excel`, params })
  },
}
