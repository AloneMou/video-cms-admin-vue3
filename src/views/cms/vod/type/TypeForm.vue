<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="父级分类ID" prop="parentId">
        <el-tree-select
          v-model="formData.parentId"
          :data="typeTree"
          :props="defaultProps"
          check-strictly
          default-expand-all
          placeholder="请选择父级分类ID"
        />
      </el-form-item>
      <el-form-item label="分类名称" prop="name">
        <el-input v-model="formData.name" placeholder="请输入分类名称" />
      </el-form-item>
      <el-form-item label="分类编码" prop="code">
        <el-input v-model="formData.code" placeholder="请输入分类编码" />
      </el-form-item>
      <el-form-item label="分类排序" prop="sort">
        <el-input v-model="formData.sort" placeholder="请输入分类排序" />
      </el-form-item>
      <el-form-item label="分类状态" prop="status">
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
      <el-form-item label="分类图标" prop="icon">
        <UploadImg v-model="formData.icon" />
      </el-form-item>
      <el-form-item label="分类封面" prop="cover">
        <UploadImg v-model="formData.cover" />
      </el-form-item>
      <el-form-item label="扩展分类" prop="extendClass">
        <el-input v-model="formData.extendClass" placeholder="请输入扩展分类" />
      </el-form-item>
      <el-form-item label="扩展地区" prop="extendArea">
        <el-input v-model="formData.extendArea" placeholder="请输入扩展地区" />
      </el-form-item>
      <el-form-item label="扩展语言" prop="extendLang">
        <el-input v-model="formData.extendLang" placeholder="请输入扩展语言" />
      </el-form-item>
      <el-form-item label="扩展年代" prop="extendYear">
        <el-input v-model="formData.extendYear" placeholder="请输入扩展年代" />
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
import { TypeApi, TypeVO } from '@/api/cms/vod/type'
import { defaultProps, handleTree } from '@/utils/tree'

/** 视频类型 表单 */
defineOptions({ name: 'TypeForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  parentId: undefined,
  name: undefined,
  code: undefined,
  sort: undefined,
  status: 1,
  icon: undefined,
  cover: undefined,
  extendClass: undefined,
  extendArea: undefined,
  extendLang: undefined,
  extendYear: undefined,
})
const formRules = reactive({
  parentId: [{ required: true, message: '父级分类ID不能为空', trigger: 'blur' }],
  name: [{ required: true, message: '分类名称不能为空', trigger: 'blur' }],
  sort: [{ required: true, message: '分类排序不能为空', trigger: 'blur' }],
  status: [{ required: true, message: '分类状态不能为空', trigger: 'blur' }],
})
const formRef = ref() // 表单 Ref
const typeTree = ref() // 树形结构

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
      formData.value = await TypeApi.getType(id)
    } finally {
      formLoading.value = false
    }
  }
  await getTypeTree()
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
    const data = formData.value as unknown as TypeVO
    if (formType.value === 'create') {
      await TypeApi.createType(data)
      message.success(t('common.createSuccess'))
    } else {
      await TypeApi.updateType(data)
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
    parentId: undefined,
    name: undefined,
    code: undefined,
    sort: undefined,
    status: 1,
    icon: undefined,
    cover: undefined,
    extendClass: undefined,
    extendArea: undefined,
    extendLang: undefined,
    extendYear: undefined,
  }
  formRef.value?.resetFields()
}

/** 获得视频类型树 */
const getTypeTree = async () => {
  typeTree.value = []
  const data = await TypeApi.getTypeList()
  const root: Tree = { id: 0, name: '顶级视频类型', children: [] }
  root.children = handleTree(data, 'id', 'parentId')
  typeTree.value.push(root)
}
</script>
