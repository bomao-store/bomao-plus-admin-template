<!-- 商品编辑弹窗 -->
<template>
  <ele-modal
    :width="1110"
    :title="isUpdate ? '修改商品' : '添加商品'"
    :body-style="{ paddingBottom: '8px', paddingTop: '0px' }"
    :loading="loading"
    v-model="visible"
  >
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-width="90px"
      @submit.prevent=""
    >
      <el-tabs v-model="activeKey">
        <el-tab-pane :name="1" label="商品信息">
          <el-row :gutter="16">
            <el-col :md="8" :sm="24" :xs="24">
              <el-form-item label="商品分类" prop="classifyId">
                <el-select
                  clearable
                  filterable
                  v-model="form.classifyId"
                  placeholder="请选择商品分类"
                >
                  <el-option
                    v-for="item in classifyList"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
              <el-form-item label="商品名称" prop="name">
                <el-input
                  clearable
                  :maxlength="2000"
                  v-model="form.name"
                  placeholder="请输入商品名称"
                />
                <div style="margin-top: 8px">
                  <ai-polish-button
                    scene="product"
                    field="product_name"
                    :text="form.name"
                    @update:text="(value) => (form.name = value)"
                  />
                </div>
              </el-form-item>
              <el-form-item label="商品介绍" prop="description">
                <el-input
                  clearable
                  type="textarea"
                  :maxlength="255"
                  :rows="4"
                  v-model="form.description"
                  placeholder="请输入商品介绍"
                />
                <div style="margin-top: 8px">
                  <ai-polish-button
                    scene="product"
                    field="product_description"
                    :text="form.description"
                    @update:text="(value) => (form.description = value)"
                  />
                </div>
              </el-form-item>
            </el-col>
            <el-col :md="8" :sm="24" :xs="24">
              <el-form-item label="商品价格" prop="price">
                <div
                  class="ele-fluid"
                  style="display: flex; align-items: center"
                >
                  <el-input-number
                    class="ele-fluid"
                    :min="0"
                    :max="999999"
                    :precision="2"
                    :controls="false"
                    placeholder="请输入商品价格"
                    v-model="form.price"
                  />
                  <span
                    :style="{
                      marginLeft: '8px',
                      color: 'var(--el-text-color-secondary)'
                    }"
                  >
                    元
                  </span>
                </div>
              </el-form-item>
              <el-form-item label="成本价格" prop="costPrice">
                <div
                  class="ele-fluid"
                  style="display: flex; align-items: center"
                >
                  <el-input-number
                    class="ele-fluid"
                    :min="0"
                    :max="999999"
                    :precision="2"
                    :controls="false"
                    placeholder="请输入成本价格"
                    v-model="form.costPrice"
                  />
                  <span
                    :style="{
                      marginLeft: '8px',
                      color: 'var(--el-text-color-secondary)'
                    }"
                  >
                    元
                  </span>
                </div>
              </el-form-item>
              <el-form-item label="排序号" prop="sortOrder">
                <el-input-number
                  class="ele-fluid"
                  :min="0"
                  :max="99999"
                  placeholder="请输入排序号"
                  v-model="form.sortOrder"
                />
              </el-form-item>
            </el-col>
            <el-col :md="8" :sm="24" :xs="24">
              <el-form-item label="商品封面" prop="coverImage">
                <div style="width: 100%">
                  <el-input
                    clearable
                    :maxlength="255"
                    v-model="form.coverImage"
                    placeholder="请输入/上传商品图标"
                  />
                  <image-upload
                    :limit="1"
                    v-model="form.coverImage"
                    :item-style="{ width: '84px', height: '84px', margin: 0 }"
                    :button-style="{ width: '84px', height: '84px', margin: 0 }"
                  />
                </div>
              </el-form-item>
              <el-form-item label="商品状态" prop="status">
                <el-radio-group v-model="form.status">
                  <el-radio :value="0">下架商品</el-radio>
                  <el-radio :value="1">上架商品</el-radio>
                </el-radio-group>
              </el-form-item>            </el-col>
          </el-row>
          <div style="margin-bottom: 22px">
            <el-divider />
          </div>
          <el-row :gutter="16">
            <el-col :md="8" :sm="24" :xs="24">
              <el-form-item label="库存来源" prop="stockSource">
                <el-radio-group v-model="form.stockSource">
                  <el-radio :value="0">手动库存</el-radio>
                  <el-radio :value="1">卡密池</el-radio>
                </el-radio-group>
                <div
                  :style="{
                    marginTop: '12px',
                    color: 'var(--el-text-color-secondary)'
                  }"
                >
                  选择卡密池时，库存由该商品SKU下已上传的卡密自动统计；选择手动库存时，请在“配置SKU”中维护。
                </div>
              </el-form-item>
              <el-form-item label="批发配置" prop="wholesaleEnabled">
                <el-radio-group
                  v-model="form.wholesaleEnabled"
                  
                >
                  <el-radio :value="0">关闭批发</el-radio>
                  <el-radio :value="1">开启批发</el-radio>
                </el-radio-group>
              </el-form-item>
              <el-form-item
                label="批发配置"
                prop="wholesaleConfig"
                :rules="[
                  {
                    required: form.wholesaleEnabled === 1,
                    message: '请输入批发配置',
                    trigger: 'blur'
                  }
                ]"
              >
                <el-input
                  clearable
                  type="textarea"
                  :maxlength="255"
                  :rows="4"
                  v-model="form.wholesaleConfig"
                  placeholder="请输入批发配置"
                  :disabled="form.wholesaleEnabled === 0"
                />
                <div
                  :style="{
                    marginTop: '12px',
                    color: 'var(--el-text-color-secondary)'
                  }"
                >
                  点击查看配置教程
                  <a href="https://bomaos.com/post/51" target="_blank">
                    配置教程
                  </a>
                </div>
              </el-form-item>
            </el-col>
            <el-col :md="8" :sm="24" :xs="24">
              <el-form-item label="最低购买" prop="minPurchaseQuantity">
                <div
                  class="ele-fluid"
                  style="display: flex; align-items: center"
                >
                  <el-input-number
                    class="ele-fluid"
                    :min="0"
                    :max="999999"
                    :controls="false"
                    placeholder="请输入最低购买数量"
                    v-model="form.minPurchaseQuantity"
                    
                  />
                  <span
                    :style="{
                      marginLeft: '8px',
                      color: 'var(--el-text-color-secondary)'
                    }"
                  >
                    个
                  </span>
                </div>
              </el-form-item>
              <el-form-item label="最大购买" prop="maxPurchaseQuantity">
                <div
                  class="ele-fluid"
                  style="display: flex; align-items: center"
                >
                  <el-input-number
                    class="ele-fluid"
                    :min="0"
                    :max="999999"
                    :controls="false"
                    placeholder="请输入最大购买数量"
                    v-model="form.maxPurchaseQuantity"
                    
                  />
                  <span
                    :style="{
                      marginLeft: '8px',
                      color: 'var(--el-text-color-secondary)'
                    }"
                  >
                    个
                  </span>
                </div>
                <div
                  :style="{
                    marginTop: '12px',
                    color: 'var(--el-text-color-secondary)'
                  }"
                >
                  最多可购买的数量【没有限制留空】
                </div>
              </el-form-item>
              <el-form-item label="定义输入" prop="customInputEnabled">
                <el-radio-group
                  v-model="form.customInputEnabled"
                  
                >
                  <el-radio :value="0">关闭输入框</el-radio>
                  <el-radio :value="1">开启输入框</el-radio>
                </el-radio-group>
              </el-form-item>
              <el-form-item
                label="输入配置"
                prop="customInput"
                :rules="[
                  {
                    required: form.customInputEnabled === 1,
                    message: '请输入自定义输入配置',
                    trigger: 'blur'
                  }
                ]"
              >
                <el-input
                  clearable
                  type="textarea"
                  :maxlength="255"
                  :rows="4"
                  v-model="form.customInput"
                  placeholder="请输入自定义输入框内容"
                  :disabled="form.customInputEnabled === 0"
                />
                <div
                  :style="{
                    marginTop: '12px',
                    color: 'var(--el-text-color-secondary)'
                  }"
                >
                  点击查看配置教程
                  <a href="https://bomaos.com/post/51" target="_blank">
                    配置教程
                  </a>
                </div>
              </el-form-item>
            </el-col>
            <el-col :md="8" :sm="24" :xs="24">
              <el-form-item label="卡密类型" prop="cardType">
                <el-radio-group
                  v-model="form.cardType"
                  :disabled="form.shippingType !== 0"
                >
                  <el-radio :value="0">一次性卡密</el-radio>
                  <el-radio :value="1">重复发货卡</el-radio>
                </el-radio-group>
              </el-form-item>
              <el-form-item label="发货类型" prop="shippingType">
                <el-radio-group
                  v-model="form.shippingType"
                  @change="onShippingType"
                >
                  <el-radio :value="0">自动发货</el-radio>
                  <el-radio :value="1">人工发货</el-radio>
                  <el-radio :value="2">实物发货</el-radio>
                </el-radio-group>
                <div
                  :style="{
                    marginTop: '12px',
                    color: 'var(--el-text-color-secondary)'
                  }"
                >
                  为了稳定性考虑、
                  <span style="color: red">发货类型</span>
                  设置好后就不允许修改了
                </div>
              </el-form-item>
              <el-form-item
                label="商品库存"
                prop="inventory"
                :rules="[
                  {
                    required: form.shippingType !== 0,
                    message: '请输入商品库存',
                    trigger: 'blur'
                  }
                ]"
              >
                <el-input-number
                  class="ele-fluid"
                  :min="0"
                  :max="999999"
                  placeholder="请输入商品库存"
                  v-model="form.inventory"
                  :disabled="form.stockSource === 1"
                />
              </el-form-item>
              <el-form-item label="商品销量" prop="salesVolume">
                <el-input-number
                  class="ele-fluid"
                  :min="0"
                  :max="999999"
                  placeholder="请输入商品销量"
                  v-model="form.salesVolume"
                  
                />
              </el-form-item>
              <el-form-item label="启用会员" prop="isAgentPrice">
                <el-radio-group v-model="form.isAgentPrice">
                  <el-radio :value="0">关闭会员</el-radio>
                  <el-radio :value="1">开启会员</el-radio>
                </el-radio-group>
              </el-form-item>
              <el-form-item
                label="会员价格"
                prop="agentPrice"
                :rules="[
                  {
                    required: form.isAgentPrice === 1,
                    message: '请输入会员价格',
                    type: 'number',
                    trigger: 'blur'
                  }
                ]"
              >
                <div
                  class="ele-fluid"
                  style="display: flex; align-items: center"
                >
                  <el-input-number
                    class="ele-fluid"
                    :min="0"
                    :max="999999"
                    :precision="2"
                    :controls="false"
                    placeholder="请输入会员价格"
                    v-model="form.agentPrice"
                    :disabled="form.isAgentPrice === 0"
                  />
                  <span
                    :style="{
                      marginLeft: '8px',
                      color: 'var(--el-text-color-secondary)'
                    }"
                  >
                    元
                  </span>
                </div>
              </el-form-item>
            </el-col>
          </el-row>
        </el-tab-pane>
        <el-tab-pane :name="2" label="商品说明">
          <el-form-item label="商品说明" prop="details">
            <byte-md-editor
              v-model="form.details"
              height="550px"
              :config="editorConfig"
            />
            <div style="margin-top: 8px">
              <ai-polish-button
                scene="product"
                field="product_details"
                :text="form.details"
                @update:text="(value) => (form.details = value)"
              />
            </div>
          </el-form-item>
        </el-tab-pane>
        <el-tab-pane :name="3" label="商品公告">
          <el-form-item label="启用公告" prop="isPlacard">
            <el-radio-group v-model="form.isPlacard">
              <el-radio :value="0">关闭公告</el-radio>
              <el-radio :value="1">开启公告</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="商品公告" prop="placard">
            <byte-md-editor
              v-model="form.placard"
              height="550px"
              :config="editorConfig"
            />
            <div style="margin-top: 8px">
              <ai-polish-button
                scene="product"
                field="product_placard"
                :text="form.placard"
                @update:text="(value) => (form.placard = value)"
              />
            </div>
          </el-form-item>
        </el-tab-pane>
        <el-tab-pane :name="4" label="卡密使用说明">
          <el-form-item label="使用说明" prop="usageInstructions">
            <byte-md-editor
              v-model="form.usageInstructions"
              height="550px"
              :config="editorConfig"
            />
            <div style="margin-top: 8px">
              <ai-polish-button
                scene="product"
                field="product_usage_instructions"
                :text="form.usageInstructions"
                @update:text="(value) => (form.usageInstructions = value)"
              />
            </div>
          </el-form-item>
        </el-tab-pane>
      </el-tabs>
    </el-form>
    <template #footer>
      <el-button @click="updateVisible(false)">取消</el-button>
      <el-button
        type="primary"
        :loading="loading"
        @click="activeKey !== 4 ? next() : save()"
      >
        {{ activeKey !== 4 ? '下一步' : '确定' }}
      </el-button>
    </template>
  </ele-modal>
</template>

<script lang="ts" setup>
  import { reactive, ref, watch } from 'vue';
  import type { FormInstance, FormRules } from 'element-plus';
  import { EleMessage } from 'ele-admin-plus';
  import ByteMdEditor from '@/components/ByteMdEditor/index.vue';
  import AiPolishButton from '@/components/AiPolishButton/index.vue';
  import ImageUpload from '@/components/ImageUpload/index.vue';
  import { useFormData } from '@/utils/use-form-data';
  import { uploadEditorImages } from '@/utils/upload-image';
  import { addProduct, updateProduct } from '@/api/product/product';
  import type { Product } from '@/api/product/product/model';
  import { listClassifys } from '@/api/product/classify';

  const props = defineProps<{
    /** 修改回显的数据 */
    data?: Product | null;
  }>();

  const emit = defineEmits<{
    (e: 'done'): void;
  }>();

  /** 弹窗是否打开 */
  const visible = defineModel<boolean>('visible', { default: false });

  /** 表单组件 */
  const formRef = ref<FormInstance | null>(null);

  /** 当前选项卡 */
  const activeKey = ref<number>(1);

  /** 是否是修改 */
  const isUpdate = ref(false);

  /** 提交状态 */
  const loading = ref(false);

  /** 商品分类 */
  const classifyList = ref<{ value?: number; label?: string }[]>([]);

  /** 表单数据 */
  const [form, resetFields, assignFields] = useFormData<Product>({
    productId: void 0,
    classifyId: void 0,
    name: '',
    price: void 0,
    isAgentPrice: 0,
    agentPrice: void 0,
    costPrice: void 0,
    description: '',
    isPlacard: 0,
    placard: '',
    details: '',
    status: 0,
    coverImage: '',
    cardType: 0,
    minPurchaseQuantity: 1,
    maxPurchaseQuantity: void 0,
    wholesaleEnabled: 0,
    wholesaleConfig: '',
    shippingType: 0,
    inventory: 0,
    salesVolume: 0,
    customInputEnabled: 0,
    customInput: '',
    stockSource: 0,
    popupNotificationEnabled: 0,
    notificationContent: '',
    usageInstructions: '',
    sortOrder: 1000
  });

  /** 表单验证规则 */
  const rules = reactive<FormRules>({
    classifyId: [
      {
        required: true,
        message: '请选择分类',
        type: 'number',
        trigger: 'change'
      }
    ],
    name: [
      {
        required: true,
        message: '请输入商品名称',
        type: 'string',
        trigger: 'blur'
      }
    ],
    price: [
      {
        required: true,
        message: '请输入商品价格',
        type: 'number',
        trigger: 'blur'
      }
    ],
    isAgentPrice: [
      {
        required: true,
        message: '请选择是否开启会员',
        type: 'number',
        trigger: 'change'
      }
    ],
    isPlacard: [
      {
        required: true,
        message: '请选择是否开启公告',
        type: 'number',
        trigger: 'change'
      }
    ],
    costPrice: [
      {
        required: true,
        message: '请输入成本价格',
        type: 'number',
        trigger: 'blur'
      }
    ],
    description: [
      {
        required: true,
        message: '请输入商品介绍',
        type: 'string',
        trigger: 'blur'
      }
    ],
    status: [
      {
        required: true,
        message: '请选择商品状态',
        type: 'number',
        trigger: 'change'
      }
    ],
    coverImage: [
      {
        required: true,
        message: '请上传封面图片',
        type: 'string',
        trigger: 'blur'
      }
    ],
    cardType: [
      {
        required: true,
        message: '请选择卡密类型',
        type: 'number',
        trigger: 'change'
      }
    ],
    minPurchaseQuantity: [
      {
        required: true,
        message: '请输入最低购买数量',
        type: 'number',
        trigger: 'blur'
      }
    ],
    wholesaleEnabled: [
      {
        required: true,
        message: '请选择是否启用批发功能',
        type: 'number',
        trigger: 'change'
      }
    ],
    shippingType: [
      {
        required: true,
        message: '请选择发货类型',
        type: 'number',
        trigger: 'change'
      }
    ],
    salesVolume: [
      {
        required: true,
        message: '请输入商品销量',
        type: 'number',
        trigger: 'blur'
      }
    ],
    customInputEnabled: [
      {
        required: true,
        message: '请选择自定义输入框内容',
        type: 'number',
        trigger: 'change'
      }
    ],
    popupNotificationEnabled: [
      {
        required: true,
        message: '请选择是否开启弹窗通知',
        type: 'number',
        trigger: 'change'
      }
    ],
    sortOrder: [
      {
        required: true,
        message: '请输入商品排序',
        type: 'number',
        trigger: 'blur'
      }
    ],
    details: [
      {
        required: true,
        message: '请输入商品说明',
        type: 'string',
        trigger: 'blur'
      }
    ]
  });

  /** 编辑器配置 */
  const editorConfig = reactive({
    uploadImages: uploadEditorImages
  });

  /** 查询商品分类 */
  listClassifys()
    .then((list) => {
      classifyList.value = list.map((d) => ({
        value: d.classifyId,
        label: d.name
      }));
    })
    .catch((e) => {
      EleMessage.error({ message: e.message, plain: true });
    });

  /** 下一步 */
  const next = () => {
    activeKey.value += 1;
  };

  /** 发货类型改变 */
  const onShippingType = () => {
    if (form.shippingType === 0) {
      form.inventory = 0;
    } else {
      form.cardType = 0;
    }
  };

  /** 保存编辑 */
  const save = () => {
    if (!formRef.value) {
      return;
    }
    formRef.value
      .validate()
      .then(() => {
        loading.value = true;
        const saveOrUpdate = isUpdate.value ? updateProduct : addProduct;
        saveOrUpdate(form)
          .then((msg) => {
            loading.value = false;
            EleMessage.success({ message: msg, plain: true });
            updateVisible(false);
            emit('done');
          })
          .catch((e) => {
            loading.value = false;
            EleMessage.error({ message: e.message, plain: true });
          });
      })
      .catch(() => {
        EleMessage.warning({
          message: '您还有未输入的内容、请检查后再提交',
          plain: true
        });
      });
  };

  /** 更新visible */
  const updateVisible = (value: boolean) => {
    visible.value = value;
  };

  /** 弹窗打开关闭监听 */
  watch(visible, (value) => {
    if (value) {
      if (props.data) {
        assignFields(props.data);
        isUpdate.value = true;
      } else {
        isUpdate.value = false;
      }
    } else {
      activeKey.value = 1;
      resetFields();
      formRef.value?.clearValidate();
    }
  });
</script>
