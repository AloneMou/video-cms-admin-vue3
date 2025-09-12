<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="视频状态" prop="status">
        <el-radio-group v-model="formData.status">
          <el-radio
            v-for="dict in getIntDictOptions(DICT_TYPE.CMS_VOD_STATUS)"
            :key="dict.value"
            :label="dict.value"
          >
            {{ dict.label }}
          </el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="视频名" prop="name">
        <el-input v-model="formData.name" placeholder="请输入视频名" />
      </el-form-item>
      <el-form-item label="副标题" prop="subName">
        <el-input v-model="formData.subName" placeholder="请输入副标题" />
      </el-form-item>
      <el-form-item label="影视名称" prop="enName">
        <el-input v-model="formData.enName" placeholder="请输入影视名称" />
      </el-form-item>
      <el-form-item label="首字母" prop="letter">
        <el-input v-model="formData.letter" placeholder="请输入首字母" />
      </el-form-item>
      <el-form-item label="视频标签" prop="tagIds">
        <el-input v-model="formData.tagIds" placeholder="请输入视频标签" />
      </el-form-item>
      <el-form-item label="视频分类" prop="classifyIds">
        <el-input v-model="formData.classifyIds" placeholder="请输入视频分类" />
      </el-form-item>
      <el-form-item label="视频封面" prop="cover">
        <UploadImg v-model="formData.cover" />
      </el-form-item>
      <el-form-item label="缩略图" prop="thumb">
        <UploadImg v-model="formData.thumb" />
      </el-form-item>
      <el-form-item label="轮播图" prop="slide">
        <UploadImg v-model="formData.slide" />
      </el-form-item>
      <el-form-item label="演员列表" prop="actor">
        <el-input v-model="formData.actor" placeholder="请输入演员列表" />
      </el-form-item>
      <el-form-item label="导演" prop="director">
        <el-input v-model="formData.director" placeholder="请输入导演" />
      </el-form-item>
      <el-form-item label="编剧" prop="writer">
        <el-input v-model="formData.writer" placeholder="请输入编剧" />
      </el-form-item>
      <el-form-item label="幕后" prop="behind">
        <el-input v-model="formData.behind" placeholder="请输入幕后" />
      </el-form-item>
      <el-form-item label="简介" prop="blurb">
        <el-input v-model="formData.blurb" placeholder="请输入简介" />
      </el-form-item>
      <el-form-item label="备注" prop="remarks">
        <el-input v-model="formData.remarks" placeholder="请输入备注" />
      </el-form-item>
      <el-form-item label="上映时间" prop="pubdate">
        <el-date-picker
          v-model="formData.pubdate"
          type="date"
          value-format="x"
          placeholder="选择上映时间"
        />
      </el-form-item>
      <el-form-item label="总集数" prop="total">
        <el-input v-model="formData.total" placeholder="请输入总集数" />
      </el-form-item>
      <el-form-item label="连载数" prop="serial">
        <el-input v-model="formData.serial" placeholder="请输入连载数" />
      </el-form-item>
      <el-form-item label="上映电视台" prop="tv">
        <el-input v-model="formData.tv" placeholder="请输入上映电视台" />
      </el-form-item>
      <el-form-item label="节目周期" prop="weekday">
        <el-input v-model="formData.weekday" placeholder="请输入节目周期" />
      </el-form-item>
      <el-form-item label="地区" prop="area">
        <el-input v-model="formData.area" placeholder="请输入地区" />
      </el-form-item>
      <el-form-item label="语言" prop="lang">
        <el-input v-model="formData.lang" placeholder="请输入语言" />
      </el-form-item>
      <el-form-item label="年份" prop="year">
        <el-input v-model="formData.year" placeholder="请输入年份" />
      </el-form-item>
      <el-form-item label="版本-dvd,hd,720p" prop="version">
        <el-input v-model="formData.version" placeholder="请输入版本-dvd,hd,720p" />
      </el-form-item>
      <el-form-item label="资源类别" prop="state">
        <el-input v-model="formData.state" placeholder="请输入资源类别" />
      </el-form-item>
      <el-form-item label="编辑人员" prop="author">
        <el-input v-model="formData.author" placeholder="请输入编辑人员" />
      </el-form-item>
      <el-form-item label="是否完结 0 未完结 1 完结" prop="isFinish">
        <el-input v-model="formData.isFinish" placeholder="请输入是否完结 0 未完结 1 完结" />
      </el-form-item>
      <el-form-item label="推荐等级" prop="levelId">
        <el-input v-model="formData.levelId" placeholder="请输入推荐等级" />
      </el-form-item>
      <el-form-item label="时长" prop="duration">
        <el-input v-model="formData.duration" placeholder="请输入时长" />
      </el-form-item>
      <el-form-item label="顶数" prop="up">
        <el-input v-model="formData.up" placeholder="请输入顶数" />
      </el-form-item>
      <el-form-item label="踩数" prop="down">
        <el-input v-model="formData.down" placeholder="请输入踩数" />
      </el-form-item>
      <el-form-item label="平均分" prop="score">
        <el-input v-model="formData.score" placeholder="请输入平均分" />
      </el-form-item>
      <el-form-item label="总评分人数" prop="scoreAll">
        <el-input v-model="formData.scoreAll" placeholder="请输入总评分人数" />
      </el-form-item>
      <el-form-item label="评分次数" prop="scoreNum">
        <el-input v-model="formData.scoreNum" placeholder="请输入评分次数" />
      </el-form-item>
      <el-form-item label="更新时间" prop="time">
        <el-date-picker
          v-model="formData.time"
          type="date"
          value-format="x"
          placeholder="选择更新时间"
        />
      </el-form-item>
      <el-form-item label="添加时间" prop="addTime">
        <el-date-picker
          v-model="formData.addTime"
          type="date"
          value-format="x"
          placeholder="选择添加时间"
        />
      </el-form-item>
      <el-form-item label="豆瓣ID" prop="doubanId">
        <el-input v-model="formData.doubanId" placeholder="请输入豆瓣ID" />
      </el-form-item>
      <el-form-item label="豆瓣评分" prop="doubanScore">
        <el-input v-model="formData.doubanScore" placeholder="请输入豆瓣评分" />
      </el-form-item>
      <el-form-item label="详细内容介绍" prop="content">
        <Editor v-model="formData.content" height="150px" />
      </el-form-item>
      <el-form-item label="类型ID" prop="typeId">
        <el-select v-model="formData.typeId" placeholder="请选择类型ID">
          <el-option label="请选择字典生成" value="" />
        </el-select>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { getIntDictOptions, DICT_TYPE } from '@/utils/dict'
import { VideoApi, VideoVO } from '@/api/cms/vod/video'

/** 视频信息 表单 */
defineOptions({ name: 'VideoForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  status: undefined,
  name: undefined,
  subName: undefined,
  enName: undefined,
  letter: undefined,
  tagIds: undefined,
  classifyIds: undefined,
  cover: undefined,
  thumb: undefined,
  slide: undefined,
  actor: undefined,
  director: undefined,
  writer: undefined,
  behind: undefined,
  blurb: undefined,
  remarks: undefined,
  pubdate: undefined,
  total: undefined,
  serial: undefined,
  tv: undefined,
  weekday: undefined,
  area: undefined,
  lang: undefined,
  year: undefined,
  version: undefined,
  state: undefined,
  author: undefined,
  isFinish: undefined,
  levelId: undefined,
  duration: undefined,
  up: undefined,
  down: undefined,
  score: undefined,
  scoreAll: undefined,
  scoreNum: undefined,
  time: undefined,
  addTime: undefined,
  doubanId: undefined,
  doubanScore: undefined,
  content: undefined,
  typeId: undefined,
})
const formRules = reactive({
})
const formRef = ref() // 表单 Ref

/** 打开弹窗 */
const open = async (type: string, id?: number) => {
  dialogVisible.value = true
  dialogTitle.value = t('action.' + type)
  formType.value = type
  resetForm()
  // 修改时，设置数据
  if (id) {
    formLoading.value = true
    try {
      formData.value = await VideoApi.getVideo(id)
    } finally {
      formLoading.value = false
    }
  }
}
defineExpose({ open }) // 提供 open 方法，用于打开弹窗

/** 提交表单 */
const emit = defineEmits(['success']) // 定义 success 事件，用于操作成功后的回调
const submitForm = async () => {
  // 校验表单
  await formRef.value.validate()
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as VideoVO
    if (formType.value === 'create') {
      await VideoApi.createVideo(data)
      message.success(t('common.createSuccess'))
    } else {
      await VideoApi.updateVideo(data)
      message.success(t('common.updateSuccess'))
    }
    dialogVisible.value = false
    // 发送操作成功的事件
    emit('success')
  } finally {
    formLoading.value = false
  }
}

/** 重置表单 */
const resetForm = () => {
  formData.value = {
    status: undefined,
    name: undefined,
    subName: undefined,
    enName: undefined,
    letter: undefined,
    tagIds: undefined,
    classifyIds: undefined,
    cover: undefined,
    thumb: undefined,
    slide: undefined,
    actor: undefined,
    director: undefined,
    writer: undefined,
    behind: undefined,
    blurb: undefined,
    remarks: undefined,
    pubdate: undefined,
    total: undefined,
    serial: undefined,
    tv: undefined,
    weekday: undefined,
    area: undefined,
    lang: undefined,
    year: undefined,
    version: undefined,
    state: undefined,
    author: undefined,
    isFinish: undefined,
    levelId: undefined,
    duration: undefined,
    up: undefined,
    down: undefined,
    score: undefined,
    scoreAll: undefined,
    scoreNum: undefined,
    time: undefined,
    addTime: undefined,
    doubanId: undefined,
    doubanScore: undefined,
    content: undefined,
    typeId: undefined,
  }
  formRef.value?.resetFields()
}
</script>
