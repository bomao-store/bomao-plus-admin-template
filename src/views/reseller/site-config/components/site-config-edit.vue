<!-- 编辑分销站点配置 -->
<template>
  <ele-modal
    form
    :width="760"
    title="编辑分销站点"
    :loading="loading"
    v-bind="modalProps"
    :body-style="{ maxHeight: '68vh', overflow: 'auto' }"
  >
    <el-alert
      v-if="data?.memberEmail"
      :title="`${data.memberNickName || ''} ${data.memberEmail}`"
      type="info"
      :closable="false"
      style="margin-bottom: 16px"
    />
    <el-form ref="formRef" :model="form" :rules="rules" label-width="110px" @submit.prevent="">
      <div class="section-title">品牌信息</div>
      <el-row :gutter="16">
        <el-col :span="12">
          <el-form-item label="站点名称" prop="siteName">
            <el-input v-model.trim="form.siteName" placeholder="留空则使用主站名称" clearable />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="主题色" prop="themeColor">
            <div style="display: flex; align-items: center; gap: 10px">
              <el-color-picker v-model="form.themeColor" />
              <el-input
                v-model.trim="form.themeColor"
                placeholder="#531dab"
                style="max-width: 140px"
                clearable
              />
            </div>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="站点Logo" prop="logo">
            <el-input v-model.trim="form.logo" placeholder="图片URL，留空使用主站Logo" clearable />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="Favicon" prop="favicon">
            <el-input v-model.trim="form.favicon" placeholder="favicon URL" clearable />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="站点简介" prop="introduction">
            <el-input
              v-model="form.introduction"
              type="textarea"
              :rows="2"
              :maxlength="500"
              show-word-limit
              placeholder="展示在页脚的平台简介"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <div class="section-title">公告设置</div>
      <el-form-item label="开启弹出公告">
        <el-switch v-model="form.announcementEnabled" :active-value="1" :inactive-value="0" />
      </el-form-item>
      <el-form-item v-if="form.announcementEnabled === 1" label="公告标题">
        <el-input v-model.trim="form.announcementTitle" :maxlength="200" placeholder="公告标题" />
      </el-form-item>
      <el-form-item v-if="form.announcementEnabled === 1" label="公告内容">
        <el-input
          v-model="form.announcementContent"
          type="textarea"
          :rows="3"
          :maxlength="20000"
          placeholder="访客进入分销站首页时弹窗展示的内容"
        />
      </el-form-item>
      <el-form-item label="顶部紧急消息">
        <el-input
          v-model.trim="form.urgentMessage"
          :maxlength="500"
          placeholder="显示在站点顶部公告栏，留空则不显示"
        />
      </el-form-item>

      <div class="section-title">SEO 设置</div>
      <el-form-item label="SEO关键词">
        <el-input v-model.trim="form.seoKeywords" :maxlength="500" placeholder="多个关键词用英文逗号分隔" />
      </el-form-item>
      <el-form-item label="SEO描述">
        <el-input v-model.trim="form.seoDescription" type="textarea" :rows="2" :maxlength="1000" />
      </el-form-item>

      <div class="section-title">
        高级配置
        <span class="section-tip">以下字段为 JSON，留空则使用主站配置</span>
      </div>
      <el-form-item label="客服配置">
        <el-input
          v-model="form.supportConfig"
          type="textarea"
          :rows="3"
          placeholder='[{"label":"客服QQ","name":"点击联系","url":"https://..."}]'
        />
      </el-form-item>
      <el-form-item label="工作时间">
        <el-input
          v-model="form.workTimeConfig"
          type="textarea"
          :rows="2"
          placeholder='{"operatingHours":"9:00-22:00","weekends":"周末无休","description":"在线客服"}'
        />
      </el-form-item>
      <el-form-item label="页脚链接">
        <el-input
          v-model="form.footerLinks"
          type="textarea"
          :rows="2"
          placeholder='[{"label":"帮助中心","url":"/blog"}]'
        />
      </el-form-item>
      <el-form-item label="导航链接">
        <el-input
          v-model="form.navConfig"
          type="textarea"
          :rows="2"
          placeholder='[{"label":"全部商品","url":"/"}]'
        />
      </el-form-item>
      <el-form-item label="服务保障">
        <el-input
          v-model="form.storeServiceConfig"
          type="textarea"
          :rows="3"
          placeholder='[{"name":"自动发货","summary":"支付后自动发货","icon":"<svg></svg>"}]'
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <btn-items
        :items="[
          { preset: 'cancel', onClick: () => closeModal() },
          { preset: 'save', onClick: () => handleSave() }
        ]"
      />
    </template>
  </ele-modal>
</template>

<script lang="ts" setup>
  import { reactive, ref } from 'vue';
  import type { FormInstance, FormRules } from 'element-plus';
  import { EleMessage, useModal } from 'ele-admin-plus';
  import { updateResellerSiteConfig } from '@/api/reseller';
  import type {
    ResellerSiteConfig,
    ResellerSiteConfigRow
  } from '@/api/reseller/model';

  const props = defineProps<{
    data?: ResellerSiteConfigRow | null;
  }>();

  const emit = defineEmits<{
    (e: 'done'): void;
  }>();

  const { modalProps, closeModal } = useModal();
  const formRef = ref<FormInstance | null>(null);
  const loading = ref(false);

  const existing = props.data?.siteConfig;

  const form = reactive<ResellerSiteConfig>({
    siteName: existing?.siteName ?? '',
    logo: existing?.logo ?? '',
    favicon: existing?.favicon ?? '',
    themeColor: existing?.themeColor ?? '#531dab',
    introduction: existing?.introduction ?? '',
    announcementEnabled: existing?.announcementEnabled ?? 0,
    announcementTitle: existing?.announcementTitle ?? '',
    announcementContent: existing?.announcementContent ?? '',
    urgentMessage: existing?.urgentMessage ?? '',
    seoKeywords: existing?.seoKeywords ?? '',
    seoDescription: existing?.seoDescription ?? '',
    supportConfig: existing?.supportConfig ?? '',
    workTimeConfig: existing?.workTimeConfig ?? '',
    footerLinks: existing?.footerLinks ?? '',
    navConfig: existing?.navConfig ?? '',
    storeServiceConfig: existing?.storeServiceConfig ?? ''
  });

  const rules = reactive<FormRules>({
    siteName: [{ max: 120, message: '站点名称不能超过120字', trigger: 'blur' }],
    themeColor: [
      {
        pattern: /^#[0-9a-fA-F]{6}$/,
        message: '主题色格式为 #RRGGBB',
        trigger: 'blur'
      }
    ]
  });

  const validateJson = (value: string, label: string) => {
    if (!value) {
      return true;
    }
    try {
      JSON.parse(value);
      return true;
    } catch (e) {
      EleMessage.error({ message: `${label} JSON格式不正确`, plain: true });
      return false;
    }
  };

  const handleSave = () => {
    formRef.value?.validate?.((valid) => {
      if (!valid) {
        return;
      }
      if (
        !validateJson(form.supportConfig || '', '客服配置') ||
        !validateJson(form.workTimeConfig || '', '工作时间') ||
        !validateJson(form.footerLinks || '', '页脚链接') ||
        !validateJson(form.navConfig || '', '导航链接') ||
        !validateJson(form.storeServiceConfig || '', '服务保障')
      ) {
        return;
      }
      loading.value = true;
      updateResellerSiteConfig(props.data?.resellerId as number, { ...form })
        .then((msg) => {
          loading.value = false;
          EleMessage.success({ message: msg, plain: true });
          emit('done');
          closeModal();
        })
        .catch((e) => {
          loading.value = false;
          EleMessage.error({ message: e.message, plain: true });
        });
    });
  };
</script>

<style scoped>
  .section-title {
    font-size: 14px;
    font-weight: 600;
    color: #262626;
    margin: 6px 0 14px;
    padding-left: 8px;
    border-left: 3px solid #531dab;
  }

  .section-tip {
    font-size: 12px;
    font-weight: 400;
    color: #999;
    margin-left: 8px;
  }
</style>
