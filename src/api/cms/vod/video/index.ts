import request from '@/config/axios'

// 视频信息 VO
export interface VideoVO {
  status: number // 视频状态
  name: string // 视频名
  subName: string // 副标题
  enName: string // 影视名称
  letter: string // 首字母
  tagIds: string // 视频标签
  classifyIds: string // 视频分类
  cover: string // 视频封面
  thumb: string // 缩略图
  slide: string // 轮播图
  actor: string // 演员列表
  director: string // 导演
  writer: string // 编剧
  behind: string // 幕后
  blurb: string // 简介
  remarks: string // 备注
  pubdate: string // 上映时间
  total: number // 总集数
  serial: number // 连载数
  tv: string // 上映电视台
  weekday: number // 节目周期
  area: string // 地区
  lang: string // 语言
  year: number // 年份
  version: string // 版本-dvd,hd,720p
  state: string // 资源类别
  author: string // 编辑人员
  isFinish: number // 是否完结 0 未完结 1 完结
  levelId: number // 推荐等级
  duration: string // 时长
  up: number // 顶数
  down: number // 踩数
  score: number // 平均分
  scoreAll: number // 总评分人数
  scoreNum: number // 评分次数
  time: Date // 更新时间
  addTime: Date // 添加时间
  doubanId: number // 豆瓣ID
  doubanScore: number // 豆瓣评分
  content: string // 详细内容介绍
  typeId: number // 类型ID
}

// 视频信息 API
export const VideoApi = {
  // 查询视频信息分页
  getVideoPage: async (params: any) => {
    return await request.get({ url: `/vod/video/page`, params })
  },

  // 查询视频信息详情
  getVideo: async (id: number) => {
    return await request.get({ url: `/vod/video/get?id=` + id })
  },

  // 新增视频信息
  createVideo: async (data: VideoVO) => {
    return await request.post({ url: `/vod/video/create`, data })
  },

  // 修改视频信息
  updateVideo: async (data: VideoVO) => {
    return await request.put({ url: `/vod/video/update`, data })
  },

  // 删除视频信息
  deleteVideo: async (id: number) => {
    return await request.delete({ url: `/vod/video/delete?id=` + id })
  },

  // 导出视频信息 Excel
  exportVideo: async (params) => {
    return await request.download({ url: `/vod/video/export-excel`, params })
  },
}
