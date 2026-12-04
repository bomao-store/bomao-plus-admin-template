<!-- 网站设置 -->
<template>
  <ele-page hide-footer>
    <div class="store-setting">
      <!-- 页头 -->
      <div class="store-setting__hero">
        <span class="hero-icon">
          <el-icon><Shop /></el-icon>
        </span>
        <div class="hero-text">
          <div class="hero-title">网站设置</div>
          <div class="hero-desc">
            网站设置与商店配置，统一管理站点信息、公告内容与邮件服务
          </div>
        </div>
        <el-tag class="hero-tag" type="warning" effect="light" round>
          <el-icon><WarningFilled /></el-icon>
          <span>保存后需重启项目生效</span>
        </el-tag>
      </div>

      <div class="store-setting__layout">
        <!-- 设置导航 -->
        <nav class="setting-nav">
          <button
            v-for="item in sections"
            :key="item.name"
            type="button"
            class="setting-nav__item"
            :class="{ 'is-active': active === item.name }"
            @click="switchSection(item.name)"
          >
            <el-icon><component :is="item.icon" /></el-icon>
            <span>{{ item.label }}</span>
          </button>
        </nav>

        <!-- 设置内容 -->
        <div class="setting-main">
          <div ref="paneHeadRef" class="pane-head">
            <div class="pane-head__title">{{ currentSection.label }}</div>
            <div class="pane-head__desc">{{ currentSection.desc }}</div>
          </div>

          <!-- 网站配置 -->
          <div v-show="active === 'website'" class="setting-pane">
            <section class="setting-group">
              <div class="setting-group__head">
                <el-icon><Shop /></el-icon>
                <span>基本信息</span>
              </div>
              <div class="setting-card">
                <div class="setting-row">
                  <div class="setting-row__meta">
                    <div class="setting-row__title">网站名称</div>
                    <div class="setting-row__desc">
                      展示在浏览器标题栏与商店页顶部
                    </div>
                  </div>
                  <div class="setting-row__control">
                    <el-input
                      v-model="form.websiteName"
                      size="large"
                      placeholder="请输入网站名称"
                      clearable
                    />
                  </div>
                </div>
                <div class="setting-row">
                  <div class="setting-row__meta">
                    <div class="setting-row__title">商店域名</div>
                    <div class="setting-row__desc">
                      邮件机器人等场景会使用该域名
                    </div>
                  </div>
                  <div class="setting-row__control">
                    <el-input
                      v-model="form.websiteDomain"
                      size="large"
                      placeholder="https://example.com"
                      clearable
                    />
                  </div>
                </div>
                <div class="setting-row">
                  <div class="setting-row__meta">
                    <div class="setting-row__title">网站图标</div>
                    <div class="setting-row__desc">
                      浏览器标签页图标，建议使用 64 × 64 的 PNG 或 ICO
                    </div>
                  </div>
                  <div class="setting-row__control">
                    <div class="image-field">
                      <image-upload
                        v-model="form.favicon"
                        :limit="1"
                        :tools="false"
                        :sortable="false"
                        :drag="false"
                        list-type="image"
                      />
                      <el-input
                        v-model="form.favicon"
                        size="large"
                        placeholder="图片地址，或点击左侧上传"
                        clearable
                      />
                    </div>
                  </div>
                </div>
                <div class="setting-row">
                  <div class="setting-row__meta">
                    <div class="setting-row__title">商店图标</div>
                    <div class="setting-row__desc">
                      商店前台展示的品牌图标，建议使用正方形图片
                    </div>
                  </div>
                  <div class="setting-row__control">
                    <div class="image-field">
                      <image-upload
                        v-model="form.websiteIcon"
                        :limit="1"
                        :tools="false"
                        :sortable="false"
                        :drag="false"
                        list-type="image"
                      />
                      <el-input
                        v-model="form.websiteIcon"
                        size="large"
                        placeholder="图片地址，或点击左侧上传"
                        clearable
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section class="setting-group">
              <div class="setting-group__head">
                <el-icon><Search /></el-icon>
                <span>SEO 与介绍</span>
              </div>
              <div class="setting-card">
                <div class="setting-row is-stacked">
                  <div class="setting-row__meta">
                    <div class="setting-row__title">SEO 关键词</div>
                    <div class="setting-row__desc">
                      用于搜索引擎收录，多个关键词可用英文逗号分隔
                    </div>
                  </div>
                  <div class="setting-row__control">
                    <div class="ai-field">
                      <div class="ai-field__actions">
                        <AiPolishButton
                          scene="setting"
                          field="seo_keywords"
                          :text="form.keywords"
                          @update:text="form.keywords = $event"
                        />
                      </div>
                      <el-input
                        v-model="form.keywords"
                        size="large"
                        type="textarea"
                        :rows="3"
                        :maxlength="255"
                        show-word-limit
                        placeholder="请输入 SEO 关键词"
                      />
                    </div>
                  </div>
                </div>
                <div class="setting-row is-stacked">
                  <div class="setting-row__meta">
                    <div class="setting-row__title">网站描述</div>
                    <div class="setting-row__desc">
                      简要描述网站内容，用于搜索引擎结果摘要
                    </div>
                  </div>
                  <div class="setting-row__control">
                    <div class="ai-field">
                      <div class="ai-field__actions">
                        <AiPolishButton
                          scene="setting"
                          field="seo_description"
                          :text="form.description"
                          @update:text="form.description = $event"
                        />
                      </div>
                      <el-input
                        v-model="form.description"
                        size="large"
                        type="textarea"
                        :rows="3"
                        :maxlength="255"
                        show-word-limit
                        placeholder="请输入网站描述"
                      />
                    </div>
                  </div>
                </div>
                <div class="setting-row is-stacked">
                  <div class="setting-row__meta">
                    <div class="setting-row__title">网站介绍</div>
                    <div class="setting-row__desc">
                      商店页面的详细介绍，用于向用户说明服务内容
                    </div>
                  </div>
                  <div class="setting-row__control">
                    <div class="ai-field">
                      <div class="ai-field__actions">
                        <AiPolishButton
                          scene="setting"
                          field="introduction"
                          :text="form.introduction"
                          @update:text="form.introduction = $event"
                        />
                      </div>
                      <el-input
                        v-model="form.introduction"
                        size="large"
                        type="textarea"
                        :rows="4"
                        :maxlength="255"
                        show-word-limit
                        placeholder="请输入网站介绍"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <!-- 商店配置 -->
          <div v-show="active === 'shop_config'" class="setting-pane">
            <section class="setting-group">
              <div class="setting-group__head">
                <el-icon><SetUp /></el-icon>
                <span>功能开关</span>
              </div>
              <div class="setting-group__desc">
                关闭后前台对应入口隐藏、相关接口停止使用；后台管理入口保留，历史数据不会删除。
              </div>
              <div class="setting-card">
                <div class="setting-row">
                  <div class="setting-row__meta">
                    <div class="setting-row__title">分销功能</div>
                    <div class="setting-row__desc">
                      关闭后前台隐藏「分销中心」，白标站点、分销价与分销佣金停止使用
                    </div>
                  </div>
                  <div class="setting-row__control is-auto">
                    <el-switch
                      size="large"
                      v-model="form.enableReseller"
                      :active-value="1"
                      :inactive-value="0"
                    />
                  </div>
                </div>
                <div class="setting-row">
                  <div class="setting-row__meta">
                    <div class="setting-row__title">API 对接</div>
                    <div class="setting-row__desc">
                      关闭后前台隐藏「API 对接」，会员 API
                      凭证与开放接口停止使用
                    </div>
                  </div>
                  <div class="setting-row__control is-auto">
                    <el-switch
                      size="large"
                      v-model="form.enableApiIntegration"
                      :active-value="1"
                      :inactive-value="0"
                    />
                  </div>
                </div>
                <div class="setting-row">
                  <div class="setting-row__meta">
                    <div class="setting-row__title">会员功能</div>
                    <div class="setting-row__desc">
                      关闭后前台隐藏「我的会员」和会员套餐，停止会员权益与代理价；登录、订单、钱包不受影响
                    </div>
                  </div>
                  <div class="setting-row__control is-auto">
                    <el-switch
                      size="large"
                      v-model="form.enableMember"
                      :active-value="1"
                      :inactive-value="0"
                    />
                  </div>
                </div>
                <div class="setting-row">
                  <div class="setting-row__meta">
                    <div class="setting-row__title">邀请返利</div>
                    <div class="setting-row__desc">
                      关闭后前台隐藏「邀请返利」，停止新增返利、提现与积分划转；已有返利数据保留
                    </div>
                  </div>
                  <div class="setting-row__control is-auto">
                    <el-switch
                      size="large"
                      v-model="form.enableInviteRebate"
                      :active-value="1"
                      :inactive-value="0"
                    />
                  </div>
                </div>
                <div class="setting-row">
                  <div class="setting-row__meta">
                    <div class="setting-row__title">卡密兑换</div>
                    <div class="setting-row__desc">
                      关闭后前台隐藏钱包「卡密兑换」入口，停止卡券兑换接口；已有卡密与兑换记录保留
                    </div>
                  </div>
                  <div class="setting-row__control is-auto">
                    <el-switch
                      size="large"
                      v-model="form.enableCardExchange"
                      :active-value="1"
                      :inactive-value="0"
                    />
                  </div>
                </div>
              </div>
            </section>

            <section class="setting-group">
              <div class="setting-group__head">
                <el-icon><HomeFilled /></el-icon>
                <span>首页展示</span>
              </div>
              <div class="setting-card">
                <div class="setting-row">
                  <div class="setting-row__meta">
                    <div class="setting-row__title">客户评价</div>
                    <div class="setting-row__desc">
                      控制商城首页是否展示「客户的评价」区域
                    </div>
                  </div>
                  <div class="setting-row__control is-auto">
                    <el-switch
                      v-model="form.showHomeReviews"
                      :active-value="1"
                      :inactive-value="0"
                      size="large"
                    />
                  </div>
                </div>
                <div class="setting-row">
                  <div class="setting-row__meta">
                    <div class="setting-row__title">首页轮播图</div>
                    <div class="setting-row__desc">
                      图片轮播：展示后台配置的轮播图；文本公告：使用「首页公告」的
                      Markdown 内容替换轮播图
                    </div>
                  </div>
                  <div class="setting-row__control is-auto">
                    <el-radio-group
                      v-model="form.homeCarouselMode"
                      size="large"
                    >
                      <el-radio :value="0">图片轮播</el-radio>
                      <el-radio :value="1">文本公告</el-radio>
                    </el-radio-group>
                  </div>
                </div>
                <div
                  v-if="form.homeCarouselMode === 1"
                  class="setting-row"
                >
                  <div class="setting-row__meta">
                    <div class="setting-row__title">首页公告内容</div>
                    <div class="setting-row__desc">
                      当前为文本公告模式，点击右侧按钮编辑首页公告的 Markdown
                      内容
                    </div>
                  </div>
                  <div class="setting-row__control is-auto">
                    <el-button
                      size="large"
                      round
                      plain
                      type="primary"
                      @click="openDoc('placard')"
                    >
                      <template #icon><EditPen /></template>
                      编辑首页公告
                    </el-button>
                  </div>
                </div>
              </div>
            </section>

            <section class="setting-group">
              <div class="setting-group__head">
                <el-icon><Coin /></el-icon>
                <span>返利与提现</span>
              </div>
              <div class="setting-card">
                <div class="setting-grid">
                  <div class="setting-field">
                    <div class="setting-field__label">返利比例</div>
                    <div class="setting-field__desc">
                      用户确认收货后按订单金额返还的比例
                    </div>
                    <div class="number-field">
                      <el-input-number
                        v-model="form.rebateRatio"
                        size="large"
                        :min="0"
                        :max="100"
                        controls-position="right"
                        class="ele-fluid"
                      />
                      <span class="number-field__unit">%</span>
                    </div>
                  </div>
                  <div class="setting-field">
                    <div class="setting-field__label">返利次数</div>
                    <div class="setting-field__desc">
                      单个用户可参与返利的订单次数上限
                    </div>
                    <div class="number-field">
                      <el-input-number
                        v-model="form.rebateCount"
                        size="large"
                        :min="0"
                        :max="99999999"
                        controls-position="right"
                        class="ele-fluid"
                      />
                      <span class="number-field__unit">次</span>
                    </div>
                  </div>
                  <div class="setting-field">
                    <div class="setting-field__label">提现手续费比例</div>
                    <div class="setting-field__desc">
                      用户提现时按提现金额收取的手续费比例
                    </div>
                    <div class="number-field">
                      <el-input-number
                        v-model="form.withdrawRatio"
                        size="large"
                        :min="0"
                        :max="100"
                        controls-position="right"
                        class="ele-fluid"
                      />
                      <span class="number-field__unit">%</span>
                    </div>
                  </div>
                  <div class="setting-field">
                    <div class="setting-field__label">最低提现金额</div>
                    <div class="setting-field__desc">
                      用户单次提现的最小金额
                    </div>
                    <div class="setting-field__control">
                      <el-input-number
                        v-model="form.minWithdrawAmount"
                        size="large"
                        :min="0"
                        :max="999999"
                        controls-position="right"
                        class="ele-fluid"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section class="setting-group">
              <div class="setting-group__head">
                <el-icon><Clock /></el-icon>
                <span>订单与库存</span>
              </div>
              <div class="setting-card">
                <div class="setting-row">
                  <span class="row-icon">
                    <el-icon><Clock /></el-icon>
                  </span>
                  <div class="setting-row__meta">
                    <div class="setting-row__title">锁单释放时间</div>
                    <div class="setting-row__desc">
                      下单后锁定商品库存，未支付订单超过该时间自动释放库存；设为
                      0 表示关闭锁库存
                    </div>
                  </div>
                  <div class="setting-row__control is-auto">
                    <div class="number-field">
                      <el-input-number
                        v-model="form.stockLockMinutes"
                        size="large"
                        :min="0"
                        :max="1440"
                        controls-position="right"
                        style="width: 160px"
                      />
                      <span class="number-field__unit" style="width: auto"
                        >分钟</span
                      >
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section class="setting-group">
              <div class="setting-group__head">
                <el-icon><Service /></el-icon>
                <span>客服与商店</span>
              </div>
              <div class="setting-card">
                <div class="setting-row">
                  <span class="row-icon">
                    <el-icon><ChatDotRound /></el-icon>
                  </span>
                  <div class="setting-row__meta">
                    <div class="setting-row__title">启用 Crisp 客服</div>
                    <div class="setting-row__desc">
                      在商店前台展示 Crisp 在线客服入口
                    </div>
                  </div>
                  <div class="setting-row__control is-auto">
                    <el-switch
                      size="large"
                      v-model="form.enableCrisp"
                      :active-value="1"
                      :inactive-value="0"
                    />
                  </div>
                </div>
                <div class="setting-row">
                  <div class="setting-row__meta">
                    <div class="setting-row__title">Crisp Website ID</div>
                    <div class="setting-row__desc">
                      可在 Crisp 控制台获取，启用客服后生效
                    </div>
                  </div>
                  <div class="setting-row__control">
                    <el-input
                      v-model="form.crispWebsiteId"
                      size="large"
                      placeholder="请输入 Crisp Website ID"
                      clearable
                    />
                  </div>
                </div>
                <div class="setting-row is-stacked">
                  <div class="setting-row__meta">
                    <div class="setting-row__title">卡密商店地址</div>
                    <div class="setting-row__desc">
                      卡密商店跳转地址，留空则隐藏商店入口
                    </div>
                  </div>
                  <div class="setting-row__control">
                    <el-input
                      v-model="form.cardStoreUrl"
                      size="large"
                      type="textarea"
                      :rows="2"
                      placeholder="请输入卡密商店地址"
                    />
                  </div>
                </div>
              </div>
            </section>

            <section class="setting-group">
              <div class="setting-group__head">
                <el-icon><Monitor /></el-icon>
                <span>电脑端 Footer 配置</span>
              </div>
              <div class="setting-group__desc">
                以下配置用于电脑端商城 Footer 的内容展示，逐项添加即可
              </div>
              <div class="setting-card">
                <div class="setting-row is-stacked">
                  <div class="setting-row__meta">
                    <div class="setting-row__title">客服配置</div>
                    <div class="setting-row__desc">
                      Footer 中展示的客服信息，可添加多个客服方式
                    </div>
                  </div>
                  <div class="setting-row__control">
                    <div v-if="customerServiceItems.length" class="config-list">
                      <div
                        v-for="(item, index) in customerServiceItems"
                        :key="index"
                        class="config-item"
                      >
                        <div class="config-item__head">
                          <span class="config-item__label"
                            >客服 {{ index + 1 }}</span
                          >
                          <el-button
                            link
                            type="danger"
                            size="large"
                            @click="removeCustomerService(index)"
                          >
                            <el-icon><Delete /></el-icon>
                            删除
                          </el-button>
                        </div>
                        <div class="config-grid config-grid--3">
                          <div class="config-field">
                            <label>显示名称</label>
                            <el-input
                              v-model="item.label"
                              size="large"
                              placeholder="例如：客服QQ"
                              :maxlength="50"
                            />
                          </div>
                          <div class="config-field">
                            <label>客服账号 / 名称</label>
                            <el-input
                              v-model="item.name"
                              size="large"
                              placeholder="例如：12345678 或 点击联系"
                              :maxlength="100"
                            />
                          </div>
                          <div class="config-field">
                            <label>联系链接</label>
                            <el-input
                              v-model="item.url"
                              size="large"
                              placeholder="https://、mailto: 或 tel:"
                              :maxlength="500"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div v-else class="config-empty">
                      还没有客服信息，点击下方按钮添加
                    </div>
                    <el-button
                      class="config-add"
                      size="large"
                      plain
                      type="primary"
                      @click="addCustomerService"
                    >
                      <el-icon><Plus /></el-icon>
                      添加客服
                    </el-button>
                  </div>
                </div>
                <div class="setting-row is-stacked">
                  <div class="setting-row__meta">
                    <div class="setting-row__title">工作时间配置</div>
                    <div class="setting-row__desc">
                      Footer 中展示的工作时间信息
                    </div>
                  </div>
                  <div class="setting-row__control">
                    <div class="config-grid config-grid--3">
                      <div class="config-field">
                        <label>营业时间</label>
                        <el-input
                          v-model="workTimeForm.operatingHours"
                          size="large"
                          placeholder="例如：09:00 - 22:00"
                          :maxlength="100"
                        />
                      </div>
                      <div class="config-field">
                        <label>周末安排</label>
                        <el-input
                          v-model="workTimeForm.weekends"
                          size="large"
                          placeholder="例如：周末照常"
                          :maxlength="100"
                        />
                      </div>
                      <div class="config-field">
                        <label>补充说明</label>
                        <el-input
                          v-model="workTimeForm.description"
                          size="large"
                          placeholder="例如：节假日不休"
                          :maxlength="200"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div class="setting-row is-stacked">
                  <div class="setting-row__meta">
                    <div class="setting-row__title">商店服务配置</div>
                    <div class="setting-row__desc">
                      Footer 中展示的商店服务信息，可添加多个服务项
                    </div>
                  </div>
                  <div class="setting-row__control">
                    <div v-if="storeServiceItems.length" class="config-list">
                      <div
                        v-for="(item, index) in storeServiceItems"
                        :key="index"
                        class="config-item"
                      >
                        <div class="config-item__head">
                          <span class="config-item__label"
                            >服务 {{ index + 1 }}</span
                          >
                          <el-button
                            link
                            type="danger"
                            size="large"
                            @click="removeStoreService(index)"
                          >
                            <el-icon><Delete /></el-icon>
                            删除
                          </el-button>
                        </div>
                        <div class="config-grid config-grid--2">
                          <div class="config-field">
                            <label>服务名称</label>
                            <el-input
                              size="large"
                              v-model="item.name"
                              placeholder="例如：自动发货"
                              :maxlength="50"
                            />
                          </div>
                          <div class="config-field">
                            <label>服务说明</label>
                            <el-input
                              size="large"
                              v-model="item.summary"
                              placeholder="例如：支付后自动发货"
                              :maxlength="200"
                            />
                          </div>
                        </div>
                        <div class="config-field service-icon-field">
                          <label>服务图标</label>
                          <div class="image-field">
                            <image-upload
                              :model-value="serviceIconUrl(item)"
                              :limit="1"
                              :tools="false"
                              :sortable="false"
                              :drag="false"
                              list-type="image"
                              :item-style="serviceIconItemStyle"
                              :button-style="serviceIconButtonStyle"
                              @update:model-value="
                                (value) => setServiceIconUrl(item, value)
                              "
                            />
                            <el-input
                              size="large"
                              :model-value="serviceIconUrl(item)"
                              placeholder="图片地址，或点击左侧上传"
                              clearable
                              @update:model-value="
                                (value) => setServiceIconUrl(item, value)
                              "
                            />
                          </div>
                          <div
                            v-if="isLegacyServiceIcon(item.icon)"
                            class="service-icon-legacy"
                          >
                            <span
                              class="service-icon-legacy__preview"
                              v-html="item.icon || ''"
                            ></span>
                            <span>当前为旧版 SVG 图标，上传新图片后将替换</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div v-else class="config-empty">
                      还没有商店服务，点击下方按钮添加
                    </div>
                    <el-button
                      size="large"
                      class="config-add"
                      plain
                      type="primary"
                      @click="addStoreService"
                    >
                      <el-icon><Plus /></el-icon>
                      添加商店服务
                    </el-button>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <!-- AI 模型 -->
          <div v-show="active === 'ai'" class="setting-pane">
            <section class="setting-group">
              <div class="setting-group__head">
                <el-icon><Key /></el-icon>
                <span>接口凭证</span>
              </div>
              <div class="setting-card">
                <div class="setting-row">
                  <div class="setting-row__meta">
                    <div class="setting-row__title">DeepSeek API Key</div>
                    <div class="setting-row__desc">
                      用于调用 DeepSeek 完成商品、文章与网站设置内容的 AI
                      润色，保存后立即生效
                    </div>
                  </div>
                  <div class="setting-row__control">
                    <el-input
                      size="large"
                      v-model="form.deepseekApiKey"
                      type="password"
                      show-password
                      clearable
                      :maxlength="255"
                      placeholder="请输入 DeepSeek API Key"
                    />
                  </div>
                </div>
              </div>
            </section>

            <section class="setting-group">
              <div class="setting-group__head">
                <el-icon><Cpu /></el-icon>
                <span>使用范围</span>
              </div>
              <div class="setting-card">
                <div class="ai-usage">
                  <div class="ai-usage__meta">
                    <span class="ai-usage__label">润色模型</span>
                    <el-tag size="small" round effect="plain">
                      deepseek-flash
                    </el-tag>
                  </div>
                  <div class="tag-list">
                    <span
                      v-for="item in aiUsageItems"
                      :key="item"
                      class="tag-chip"
                    >
                      {{ item }}
                    </span>
                  </div>
                  <div class="setting-row__desc">
                    配置后，以下内容支持在编辑时使用 AI 一键润色。
                  </div>
                </div>
              </div>
            </section>
          </div>

          <!-- 商店公告 -->
          <div v-show="active === 'placard'" class="setting-pane">
            <section class="setting-group">
              <div class="setting-group__head">
                <el-icon><BellFilled /></el-icon>
                <span>消息推送</span>
              </div>
              <div class="setting-card">
                <div class="setting-row is-stacked">
                  <div class="setting-row__meta">
                    <div class="setting-row__title">广播消息</div>
                    <div class="setting-row__desc">
                      展示在商店顶部的滚动广播，100 字以内
                    </div>
                  </div>
                  <div class="setting-row__control">
                    <el-input
                      size="large"
                      v-model="form.urgentMessage"
                      type="textarea"
                      :rows="2"
                      :maxlength="100"
                      show-word-limit
                      placeholder="请输入广播消息"
                    />
                  </div>
                </div>
              </div>
            </section>

            <section class="setting-group">
              <div class="setting-group__head">
                <el-icon><ChatDotRound /></el-icon>
                <span>弹窗通知</span>
              </div>
              <div class="setting-card">
                <div class="setting-row">
                  <span class="row-icon">
                    <el-icon><ChatDotRound /></el-icon>
                  </span>
                  <div class="setting-row__meta">
                    <div class="setting-row__title">开启弹窗通知</div>
                    <div class="setting-row__desc">
                      用户进入商店时弹出通知窗口
                    </div>
                  </div>
                  <div class="setting-row__control is-auto">
                    <el-switch
                      size="large"
                      v-model="form.isDialogMessage"
                      :active-value="1"
                      :inactive-value="0"
                    />
                  </div>
                </div>
                <div class="setting-row">
                  <span class="row-icon">
                    <el-icon><Document /></el-icon>
                  </span>
                  <div class="setting-row__meta">
                    <div class="setting-row__title">
                      {{ docMeta.dialogMessage.title }}
                      <el-tag
                        size="small"
                        round
                        effect="light"
                        :type="docLength('dialogMessage') ? 'success' : 'info'"
                      >
                        {{ docLength('dialogMessage') ? '已配置' : '未配置' }}
                      </el-tag>
                    </div>
                    <div class="setting-row__desc">
                      {{ docMeta.dialogMessage.desc }}
                    </div>
                  </div>
                  <div class="setting-row__control is-auto">
                    <el-button
                      size="large"
                      round
                      plain
                      type="primary"
                      @click="openDoc('dialogMessage')"
                    >
                      <template #icon><EditPen /></template>
                      编辑内容
                    </el-button>
                  </div>
                </div>
              </div>
            </section>

            <section class="setting-group">
              <div class="setting-group__head">
                <el-icon><Tickets /></el-icon>
                <span>会员权益</span>
              </div>
              <div class="setting-card">
                <div class="setting-row is-stacked">
                  <div class="setting-row__meta">
                    <div class="setting-row__title">会员权益说明</div>
                    <div class="setting-row__desc">
                      向用户说明会员可享受的权益内容
                    </div>
                  </div>
                  <div class="setting-row__control">
                    <div class="ai-field">
                      <div class="ai-field__actions">
                        <AiPolishButton
                          scene="setting"
                          field="member_benefits_description"
                          :text="form.memberBenefitsDescription"
                          @update:text="form.memberBenefitsDescription = $event"
                        />
                      </div>
                      <el-input
                        size="large"
                        v-model="form.memberBenefitsDescription"
                        type="textarea"
                        :rows="3"
                        placeholder="请输入会员权益说明"
                      />
                    </div>
                  </div>
                </div>
                <div class="setting-row is-stacked">
                  <div class="setting-row__meta">
                    <div class="setting-row__title">会员权益</div>
                    <div class="setting-row__desc">
                      逐项添加会员可享受的权益，留空则不展示会员权益
                    </div>
                  </div>
                  <div class="setting-row__control">
                    <div v-if="memberBenefitItems.length" class="config-list">
                      <div
                        v-for="(item, index) in memberBenefitItems"
                        :key="index"
                        class="config-item"
                      >
                        <div class="config-item__head">
                          <span class="config-item__label"
                            >权益 {{ index + 1 }}</span
                          >
                          <el-button
                            size="large"
                            link
                            type="danger"
                            @click="removeMemberBenefit(index)"
                          >
                            <el-icon><Delete /></el-icon>
                            删除
                          </el-button>
                        </div>
                        <div class="config-grid config-grid--2">
                          <div class="config-field">
                            <label>权益标题</label>
                            <el-input
                              size="large"
                              v-model="item.title"
                              placeholder="例如：专属折扣"
                              :maxlength="80"
                            />
                          </div>
                          <div class="config-field">
                            <label>权益说明</label>
                            <el-input
                              size="large"
                              v-model="item.description"
                              placeholder="例如：会员专享 9 折优惠"
                              :maxlength="200"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div v-else class="config-empty">
                      还没有会员权益，点击下方按钮添加
                    </div>
                    <el-button
                      size="large"
                      class="config-add"
                      plain
                      type="primary"
                      @click="addMemberBenefit"
                    >
                      <el-icon><Plus /></el-icon>
                      添加权益
                    </el-button>
                  </div>
                </div>
              </div>
            </section>

            <section class="setting-group">
              <div class="setting-group__head">
                <el-icon><Files /></el-icon>
                <span>内容文档</span>
              </div>
              <div class="setting-card">
                <div
                  v-for="field in contentDocs"
                  :key="field"
                  class="setting-row"
                >
                  <span class="row-icon">
                    <el-icon><Document /></el-icon>
                  </span>
                  <div class="setting-row__meta">
                    <div class="setting-row__title">
                      {{ docMeta[field].title }}
                      <el-tag
                        size="small"
                        round
                        effect="light"
                        :type="docLength(field) ? 'success' : 'info'"
                      >
                        {{ docLength(field) ? '已配置' : '未配置' }}
                      </el-tag>
                    </div>
                    <div class="setting-row__desc">
                      {{ docMeta[field].desc }}
                    </div>
                  </div>
                  <div class="setting-row__control is-auto">
                    <el-button
                      size="large"
                      round
                      plain
                      type="primary"
                      @click="openDoc(field)"
                    >
                      <template #icon><EditPen /></template>
                      编辑内容
                    </el-button>
                  </div>
                </div>
              </div>
            </section>

            <section class="setting-group">
              <div class="setting-group__head">
                <el-icon><DocumentChecked /></el-icon>
                <span>售后协议</span>
              </div>
              <div class="setting-card">
                <div class="setting-row">
                  <span class="row-icon">
                    <el-icon><DocumentChecked /></el-icon>
                  </span>
                  <div class="setting-row__meta">
                    <div class="setting-row__title">启用售后协议</div>
                    <div class="setting-row__desc">
                      开启后用户下单前需阅读并同意售后协议
                    </div>
                  </div>
                  <div class="setting-row__control is-auto">
                    <el-switch
                      size="large"
                      v-model="form.isAgreementEnabled"
                      :active-value="1"
                      :inactive-value="0"
                    />
                  </div>
                </div>
                <div class="setting-row">
                  <span class="row-icon">
                    <el-icon><Document /></el-icon>
                  </span>
                  <div class="setting-row__meta">
                    <div class="setting-row__title">
                      {{ docMeta.agreementContent.title }}
                      <el-tag
                        size="small"
                        round
                        effect="light"
                        :type="
                          docLength('agreementContent') ? 'success' : 'info'
                        "
                      >
                        {{
                          docLength('agreementContent') ? '已配置' : '未配置'
                        }}
                      </el-tag>
                    </div>
                    <div class="setting-row__desc">
                      {{ docMeta.agreementContent.desc }}
                    </div>
                  </div>
                  <div class="setting-row__control is-auto">
                    <el-button
                      size="large"
                      round
                      plain
                      type="primary"
                      @click="openDoc('agreementContent')"
                    >
                      <template #icon><EditPen /></template>
                      编辑内容
                    </el-button>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <!-- 邮件服务器 -->
          <div v-show="active === 'email_config'" class="setting-pane">
            <section class="setting-group">
              <div class="setting-group__head">
                <el-icon><Message /></el-icon>
                <span>邮件服务</span>
              </div>
              <div class="setting-card">
                <div class="setting-row">
                  <span class="row-icon">
                    <el-icon><Message /></el-icon>
                  </span>
                  <div class="setting-row__meta">
                    <div class="setting-row__title">开启邮件服务</div>
                    <div class="setting-row__desc">
                      开启后注册验证、找回密码等通知将通过该邮箱发送
                    </div>
                  </div>
                  <div class="setting-row__control is-auto">
                    <el-switch
                      size="large"
                      v-model="form.enableMail"
                      :active-value="1"
                      :inactive-value="0"
                    />
                  </div>
                </div>
                <div class="setting-grid">
                  <div class="setting-field">
                    <div class="setting-field__label">服务器地址</div>
                    <div class="setting-field__desc">
                      SMTP 服务器地址，如 smtp.qq.com
                    </div>
                    <div class="setting-field__control">
                      <el-input
                        size="large"
                        v-model="form.mailHost"
                        placeholder="请输入邮件服务器地址"
                        clearable
                      />
                    </div>
                  </div>
                  <div class="setting-field">
                    <div class="setting-field__label">服务器端口</div>
                    <div class="setting-field__desc">
                      SMTP 服务端口，SSL 通常为 465
                    </div>
                    <div class="setting-field__control">
                      <el-input-number
                        size="large"
                        v-model="form.mailPort"
                        :min="0"
                        :max="65535"
                        controls-position="right"
                        class="ele-fluid"
                      />
                    </div>
                  </div>
                  <div class="setting-field">
                    <div class="setting-field__label">邮件服务用户名</div>
                    <div class="setting-field__desc">
                      登录 SMTP 服务的账号
                    </div>
                    <div class="setting-field__control">
                      <el-input
                        size="large"
                        v-model="form.mailUsername"
                        placeholder="请输入邮件服务器用户名"
                        clearable
                      />
                    </div>
                  </div>
                  <div class="setting-field">
                    <div class="setting-field__label">邮件服务密码</div>
                    <div class="setting-field__desc">
                      登录 SMTP 服务的密码或授权码
                    </div>
                    <div class="setting-field__control">
                      <el-input
                        size="large"
                        v-model="form.mailPassword"
                        type="password"
                        show-password
                        clearable
                        placeholder="请输入邮件服务器密码"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <!-- 商店协议 -->
          <div v-show="active === 'agreement_config'" class="setting-pane">
            <section class="setting-group">
              <div class="setting-group__head">
                <el-icon><DocumentChecked /></el-icon>
                <span>协议文档</span>
              </div>
              <div class="setting-card">
                <div
                  v-for="field in agreementDocs"
                  :key="field"
                  class="setting-row"
                >
                  <span class="row-icon">
                    <el-icon><Document /></el-icon>
                  </span>
                  <div class="setting-row__meta">
                    <div class="setting-row__title">
                      {{ docMeta[field].title }}
                      <el-tag
                        size="small"
                        round
                        effect="light"
                        :type="docLength(field) ? 'success' : 'info'"
                      >
                        {{ docLength(field) ? '已配置' : '未配置' }}
                      </el-tag>
                    </div>
                    <div class="setting-row__desc">
                      {{ docMeta[field].desc }}
                    </div>
                  </div>
                  <div class="setting-row__control is-auto">
                    <el-button
                      size="large"
                      round
                      plain
                      type="primary"
                      @click="openDoc(field)"
                    >
                      <template #icon><EditPen /></template>
                      编辑内容
                    </el-button>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <!-- 保存操作 -->
          <div class="setting-savebar">
            <div class="savebar-status">
              <span
                class="status-dot"
                :class="{ 'is-saved': loaded && !isDirty }"
              ></span>
              <span>{{ saveStatusText }}</span>
            </div>
            <el-button
              size="large"
              type="primary"
              round
              :loading="loading"
              :disabled="!loaded"
              @click="save"
            >
              <template #icon><Check /></template>
              保存更改
            </el-button>
          </div>
        </div>
      </div>
    </div>

    <!-- 文档编辑弹窗 -->
    <el-dialog
      v-model="docDialog.visible"
      width="min(1000px, 94vw)"
      top="6vh"
      append-to-body
      destroy-on-close
      :close-on-click-modal="false"
    >
      <template #header>
        <div class="doc-dialog__title">{{ currentDoc.title }}</div>
        <div class="doc-dialog__desc">{{ currentDoc.desc }}</div>
      </template>
      <byte-md-editor
        v-model="docDialog.content"
        height="60vh"
        :config="editorConfig"
      />
      <template #footer>
        <div class="doc-dialog__footer">
          <AiPolishButton
            v-if="currentDocAiField"
            scene="setting"
            :field="currentDocAiField"
            :text="docDialog.content"
            @update:text="docDialog.content = $event"
          />
          <div class="doc-dialog__footer-actions">
            <el-button size="large" round @click="docDialog.visible = false"
              >取消</el-button
            >
            <el-button size="large" round type="primary" @click="applyDoc"
              >确定</el-button
            >
          </div>
        </div>
      </template>
    </el-dialog>
  </ele-page>
</template>

<script lang="ts" setup>
  import { computed, nextTick, onMounted, reactive, ref } from 'vue';
  import { EleMessage } from 'ele-admin-plus';
  import {
    BellFilled,
    ChatDotRound,
    Check,
    Clock,
    Coin,
    Cpu,
    Delete,
    Document,
    DocumentChecked,
    EditPen,
    Files,
    HomeFilled,
    Key,
    MagicStick,
    Message,
    Monitor,
    Plus,
    Search,
    Service,
    SetUp,
    Shop,
    Tickets,
    WarningFilled
  } from '@element-plus/icons-vue';
  import AiPolishButton from '@/components/AiPolishButton/index.vue';
  import ByteMdEditor from '@/components/ByteMdEditor/index.vue';
  import { useFormData } from '@/utils/use-form-data';
  import { uploadEditorImages } from '@/utils/upload-image';
  import {
    getStoreSetting,
    updateStoreSetting
  } from '@/api/settings/store-setting';
  import type { StoreSetting } from '@/api/settings/store-setting/model';

  defineOptions({ name: 'SettingsStoreSetting' });

  /** 左侧导航 */
  const sections = [
    {
      name: 'website',
      label: '网站配置',
      icon: Shop,
      desc: '站点基础信息、品牌图标与搜索引擎展示信息'
    },
    {
      name: 'shop_config',
      label: '商店配置',
      icon: SetUp,
      desc: '功能开关、返利提现、订单库存、客服入口与电脑端 Footer 展示配置'
    },
    {
      name: 'ai',
      label: 'AI 模型',
      icon: MagicStick,
      desc: '为商品、文章与网站设置内容提供 AI 润色能力'
    },
    {
      name: 'placard',
      label: '商店公告',
      icon: BellFilled,
      desc: '广播消息、弹窗通知、会员权益与各类内容文档'
    },
    {
      name: 'email_config',
      label: '邮件服务器',
      icon: Message,
      desc: '配置用于发送通知邮件的 SMTP 邮件服务器'
    },
    {
      name: 'agreement_config',
      label: '商店协议',
      icon: DocumentChecked,
      desc: '维护商店对用户展示的隐私政策与用户协议'
    }
  ] as const;

  type SectionName = (typeof sections)[number]['name'];

  /** 当前选项卡 */
  const active = ref<SectionName>('website');

  /** 当前选项卡信息 */
  const currentSection = computed(
    () => sections.find((item) => item.name === active.value) ?? sections[0]
  );

  /** 内容区域顶部节点 */
  const paneHeadRef = ref<HTMLElement | null>(null);

  /** 切换选项卡 */
  const switchSection = (name: SectionName) => {
    if (active.value === name) {
      return;
    }
    active.value = name;
    nextTick(() => {
      paneHeadRef.value?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });
  };

  /** 保存按钮 loading */
  const loading = ref(false);

  /** 表单数据 */
  const [form, , assignFields] = useFormData<StoreSetting>({
    id: void 0,
    websiteName: '',
    websiteDomain: '',
    favicon: '',
    keywords: '',
    description: '',
    websiteIcon: '',
    introduction: '',
    placard: '',
    isDialogMessage: 0,
    dialogMessage: '',
    rebateRatio: 5,
    rebateCount: 20,
    minWithdrawAmount: 100,
    enableCrisp: 0,
    crispWebsiteId: '',
    customerServiceConfig: '',
    workTimeConfig: '',
    storeServiceConfig: '',
    urgentMessage: '',
    privacy: '',
    userAgreement: '',
    mailHost: '',
    mailUsername: '',
    mailPassword: '',
    mailPort: 465,
    enableMail: 0,
    rechargeNotice: '',
    memberBenefitsJson: '',
    memberBenefitsDescription: '',
    helpDescription: '',
    cardStoreUrl: '',
    rebateAnnouncement: '',
    orderAnnouncement: '',
    withdrawRatio: 5,
    isAgreementEnabled: 0,
    agreementContent: '',
    deepseekApiKey: '',
    enableReseller: 1,
    enableApiIntegration: 1,
    enableMember: 1,
    enableInviteRebate: 1,
    enableCardExchange: 1,
    showHomeReviews: 1,
    homeCarouselMode: 0,
    stockLockMinutes: 15
  });

  /** 电脑端 Footer / 会员权益可视化配置项 */
  interface CustomerServiceItem {
    label: string;
    name: string;
    url: string;
    [key: string]: unknown;
  }

  interface WorkTimeConfigForm {
    operatingHours: string;
    weekends: string;
    description: string;
    [key: string]: unknown;
  }

  interface StoreServiceItem {
    name: string;
    summary: string;
    icon?: string;
    [key: string]: unknown;
  }

  interface MemberBenefitItem {
    title: string;
    description: string;
    [key: string]: unknown;
  }

  /** 新增商店服务时使用的默认图标，避免电脑端 Footer 出现空白图标 */
  const DEFAULT_SERVICE_ICON =
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2 4 6v6c0 5 3.4 9.7 8 10 4.6-.3 8-5 8-10V6l-8-4Z"/></svg>';

  const customerServiceItems = ref<CustomerServiceItem[]>([]);
  const workTimeForm = reactive<WorkTimeConfigForm>({
    operatingHours: '',
    weekends: '',
    description: ''
  });
  const storeServiceItems = ref<StoreServiceItem[]>([]);
  const memberBenefitItems = ref<MemberBenefitItem[]>([]);

  /** 解析 JSON 配置时的异常提示 */
  const configParseWarnings = ref<string[]>([]);

  const parseConfigArray = <T extends Record<string, unknown>>(
    value: string | null | undefined,
    label: string
  ): T[] => {
    if (!value?.trim()) {
      return [];
    }
    try {
      const parsed = JSON.parse(value);
      if (!Array.isArray(parsed)) {
        configParseWarnings.value.push(label);
        return [];
      }
      return parsed.filter(
        (item): item is T =>
          !!item && typeof item === 'object' && !Array.isArray(item)
      );
    } catch {
      configParseWarnings.value.push(label);
      return [];
    }
  };

  const parseConfigObject = <T extends Record<string, unknown>>(
    value: string | null | undefined,
    label: string
  ): Partial<T> => {
    if (!value?.trim()) {
      return {};
    }
    try {
      const parsed = JSON.parse(value);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        configParseWarnings.value.push(label);
        return {};
      }
      return parsed as Partial<T>;
    } catch {
      configParseWarnings.value.push(label);
      return {};
    }
  };

  /** 把后端 JSON 配置拆成可视化表单 */
  const hydrateConfigEditors = (data: StoreSetting) => {
    configParseWarnings.value = [];
    customerServiceItems.value = parseConfigArray<CustomerServiceItem>(
      data.customerServiceConfig,
      '客服配置'
    ).map((item) => ({
      ...item,
      label: String(item.label ?? ''),
      name: String(item.name ?? ''),
      url: String(item.url ?? '')
    }));
    const workTime = parseConfigObject<WorkTimeConfigForm>(
      data.workTimeConfig,
      '工作时间配置'
    );
    Object.assign(workTimeForm, workTime, {
      operatingHours: String(workTime.operatingHours ?? ''),
      weekends: String(workTime.weekends ?? ''),
      description: String(workTime.description ?? '')
    });
    storeServiceItems.value = parseConfigArray<StoreServiceItem>(
      data.storeServiceConfig,
      '商店服务配置'
    ).map((item) => ({
      ...item,
      name: String(item.name ?? ''),
      summary: String(item.summary ?? ''),
      icon:
        item.icon === DEFAULT_SERVICE_ICON
          ? ''
          : typeof item.icon === 'string'
            ? item.icon
            : ''
    }));
    memberBenefitItems.value = parseConfigArray<MemberBenefitItem>(
      data.memberBenefitsJson,
      '会员权益'
    ).map((item) => ({
      ...item,
      title: String(item.title ?? ''),
      description: String(item.description ?? '')
    }));
    if (configParseWarnings.value.length) {
      EleMessage.warning({
        message: `部分配置格式异常：${configParseWarnings.value.join('、')}，已按空配置展示，请重新填写后保存`,
        plain: true
      });
    }
  };

  const serializeConfigItems = (items: Record<string, unknown>[]) =>
    items.length ? JSON.stringify(items) : '';

  /** 把可视化表单转回后端需要的 JSON 字符串 */
  const serializeCustomerServices = () =>
    serializeConfigItems(
      customerServiceItems.value
        .map((item) => ({
          ...item,
          label: item.label.trim(),
          name: item.name.trim(),
          url: item.url.trim()
        }))
        .filter((item) => item.label || item.name || item.url)
    );

  const serializeWorkTime = () => {
    const value = {
      ...workTimeForm,
      operatingHours: workTimeForm.operatingHours.trim(),
      weekends: workTimeForm.weekends.trim(),
      description: workTimeForm.description.trim()
    };
    if (!value.operatingHours && !value.weekends && !value.description) {
      return '';
    }
    return JSON.stringify(value);
  };

  const serializeStoreServices = () =>
    serializeConfigItems(
      storeServiceItems.value
        .map((item) => ({
          ...item,
          name: item.name.trim(),
          summary: item.summary.trim()
        }))
        .filter((item) => item.name || item.summary)
    );

  const serializeMemberBenefits = () =>
    JSON.stringify(
      memberBenefitItems.value
        .map((item) => ({
          ...item,
          title: item.title.trim(),
          description: item.description.trim()
        }))
        .filter((item) => item.title || item.description)
    );

  /** 当前表单的完整状态，包含可视化配置序列化后的结果 */
  const buildFormState = (): StoreSetting => ({
    ...form,
    customerServiceConfig: serializeCustomerServices(),
    workTimeConfig: serializeWorkTime(),
    storeServiceConfig: serializeStoreServices(),
    memberBenefitsJson: serializeMemberBenefits()
  });

  const addCustomerService = () => {
    customerServiceItems.value.push({ label: '', name: '', url: '' });
  };

  const removeCustomerService = (index: number) => {
    customerServiceItems.value.splice(index, 1);
  };

  /** 判断是否为可展示的图片地址 */
  const isSafeImageUrl = (value?: string) => {
    const url = String(value ?? '').trim();
    return /^https?:\/\//i.test(url) || url.startsWith('/');
  };

  /** 服务图标上传区域与 large 输入框保持同一高度 */
  const serviceIconItemStyle = {
    width: 'var(--el-component-size-large)',
    height: 'var(--el-component-size-large)'
  };
  const serviceIconButtonStyle = {
    width: 'var(--el-component-size-large)',
    height: 'var(--el-component-size-large)'
  };

  /** 上传组件只回填图片地址，旧版 SVG 图标保持原样等待替换 */
  const serviceIconUrl = (item: StoreServiceItem) =>
    isSafeImageUrl(item.icon) ? String(item.icon).trim() : '';

  const setServiceIconUrl = (item: StoreServiceItem, value?: string) => {
    item.icon = String(value ?? '').trim();
  };

  const isLegacyServiceIcon = (icon?: string) => {
    const value = String(icon ?? '').trim();
    return !!value && !isSafeImageUrl(value);
  };

  const addStoreService = () => {
    storeServiceItems.value.push({
      name: '',
      summary: '',
      icon: ''
    });
  };

  const removeStoreService = (index: number) => {
    storeServiceItems.value.splice(index, 1);
  };

  const addMemberBenefit = () => {
    memberBenefitItems.value.push({ title: '', description: '' });
  };

  const removeMemberBenefit = (index: number) => {
    memberBenefitItems.value.splice(index, 1);
  };

  /** markdown 编辑器配置 */
  const editorConfig = reactive({
    uploadImages: uploadEditorImages
  });

  /** 设置是否已读取完成 */
  const loaded = ref(false);

  /** 已保存的数据快照，用于判断是否有未保存的修改 */
  const savedSnapshot = ref('');

  /** 是否有未保存的修改 */
  const isDirty = computed(
    () => JSON.stringify(buildFormState()) !== savedSnapshot.value
  );

  /** 保存状态文案 */
  const saveStatusText = computed(() => {
    if (!loaded.value) {
      return '正在读取设置…';
    }
    return isDirty.value ? '有未保存的修改' : '所有更改已保存';
  });

  /** 查询设置数据 */
  const loadSetting = () => {
    getStoreSetting(1)
      .then((res) => {
        assignFields(res);
        hydrateConfigEditors(res);
        savedSnapshot.value = JSON.stringify(buildFormState());
        loaded.value = true;
      })
      .catch((e) => {
        loaded.value = true;
        EleMessage.error({ message: e.message, plain: true });
      });
  };

  onMounted(loadSetting);

  /** 保存更改 */
  const save = () => {
    const payload = buildFormState();
    form.customerServiceConfig = payload.customerServiceConfig;
    form.workTimeConfig = payload.workTimeConfig;
    form.storeServiceConfig = payload.storeServiceConfig;
    form.memberBenefitsJson = payload.memberBenefitsJson;
    loading.value = true;
    updateStoreSetting(payload)
      .then(() => {
        savedSnapshot.value = JSON.stringify(buildFormState());
        EleMessage.success({ message: '保存成功', plain: true });
      })
      .catch((e) => {
        EleMessage.error({ message: e.message, plain: true });
      })
      .finally(() => {
        loading.value = false;
      });
  };

  /** AI 润色使用范围 */
  const aiUsageItems = [
    '商品标题',
    '商品介绍',
    '商品公告',
    '卡密使用说明',
    '文章标题',
    '文章内容',
    '文章摘要',
    'SEO 关键词',
    '网站描述',
    '网站介绍',
    '会员权益说明',
    '充值注意事项',
    '返利公告',
    '订单公告',
    '帮助说明',
    '首页公告'
  ];

  /** 文档字段 */
  type DocField =
    | 'rechargeNotice'
    | 'rebateAnnouncement'
    | 'orderAnnouncement'
    | 'helpDescription'
    | 'placard'
    | 'dialogMessage'
    | 'agreementContent'
    | 'privacy'
    | 'userAgreement';

  /** 文档元信息 */
  const docMeta: Record<DocField, { title: string; desc: string }> = {
    rechargeNotice: {
      title: '充值注意事项',
      desc: '展示在充值页面，支持 Markdown 编辑'
    },
    rebateAnnouncement: {
      title: '返利公告',
      desc: '展示在返利中心页面，支持 Markdown 编辑'
    },
    orderAnnouncement: {
      title: '订单公告',
      desc: '展示在订单页面，支持 Markdown 编辑'
    },
    helpDescription: {
      title: '帮助说明',
      desc: '帮助中心的说明内容，支持 Markdown 编辑'
    },
    placard: {
      title: '首页公告',
      desc: '展示在商城首页的公告内容，支持 Markdown 编辑'
    },
    dialogMessage: {
      title: '弹窗通知内容',
      desc: '用户进入商店时弹窗展示的内容，支持 Markdown 编辑'
    },
    agreementContent: {
      title: '售后协议',
      desc: '下单前展示的售后协议内容，支持 Markdown 编辑'
    },
    privacy: {
      title: '隐私政策',
      desc: '注册与下单页面展示的隐私政策，支持 Markdown 编辑'
    },
    userAgreement: {
      title: '用户协议',
      desc: '注册与下单页面展示的用户协议，支持 Markdown 编辑'
    }
  };

  /** 内容文档列表 */
  const contentDocs: DocField[] = [
    'rechargeNotice',
    'rebateAnnouncement',
    'orderAnnouncement',
    'helpDescription',
    'placard'
  ];

  /** 协议文档列表 */
  const agreementDocs: DocField[] = ['privacy', 'userAgreement'];

  /** 文档编辑弹窗 */
  const docDialog = reactive({
    visible: false,
    field: 'rechargeNotice' as DocField,
    content: ''
  });

  /** 当前编辑的文档 */
  const currentDoc = computed(() => docMeta[docDialog.field]);

  /** 支持 AI 润色的文档字段 */
  const docAiFields: Partial<Record<DocField, string>> = {
    rechargeNotice: 'recharge_notice',
    rebateAnnouncement: 'rebate_announcement',
    orderAnnouncement: 'order_announcement',
    helpDescription: 'help_description',
    placard: 'placard'
  };

  /** 当前文档对应的 AI 润色字段 */
  const currentDocAiField = computed(() => docAiFields[docDialog.field] ?? '');

  /** 文档字符数（0 表示未配置） */
  const docLength = (field: DocField): number => {
    const value = form[field];
    return typeof value === 'string' ? value.trim().length : 0;
  };

  /** 打开文档编辑弹窗 */
  const openDoc = (field: DocField) => {
    docDialog.field = field;
    docDialog.content = (form[field] as string | undefined) ?? '';
    docDialog.visible = true;
  };

  /** 确认文档编辑 */
  const applyDoc = () => {
    form[docDialog.field] = docDialog.content;
    docDialog.visible = false;
  };
</script>

<style lang="scss" scoped>
  .store-setting {
    --setting-radius: 14px;

    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  /* 页头 */
  .store-setting__hero {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 20px 24px;
    border: 1px solid var(--el-border-color-lighter);
    border-radius: var(--setting-radius);
    background: linear-gradient(
      120deg,
      var(--el-color-primary-light-9) 0%,
      var(--el-bg-color) 55%
    );
  }

  .hero-icon {
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 52px;
    height: 52px;
    border-radius: 16px;
    color: var(--el-color-primary);
    background: color-mix(
      in srgb,
      var(--el-color-primary) 12%,
      var(--el-bg-color)
    );
    font-size: 26px;
  }

  .hero-text {
    flex: 1;
    min-width: 0;
  }

  .hero-title {
    font-size: 20px;
    font-weight: 600;
    color: var(--el-text-color-primary);
  }

  .hero-desc {
    margin-top: 4px;
    font-size: 13px;
    color: var(--el-text-color-secondary);
  }

  .hero-tag {
    flex: none;

    :deep(.el-tag__content) {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
  }

  /* 布局 */
  .store-setting__layout {
    display: grid;
    grid-template-columns: 224px minmax(0, 1fr);
    gap: 16px;
    align-items: start;
  }

  .setting-nav {
    position: sticky;
    top: 16px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px;
    background: var(--el-bg-color);
    border: 1px solid var(--el-border-color-lighter);
    border-radius: var(--setting-radius);
  }

  .setting-nav__item {
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    padding: 11px 12px 11px 14px;
    border: none;
    border-radius: 10px;
    background: transparent;
    color: var(--el-text-color-regular);
    font-size: 14px;
    font-weight: 500;
    text-align: left;
    cursor: pointer;
    transition:
      background-color 0.2s,
      color 0.2s;

    .el-icon {
      flex: none;
      font-size: 17px;
    }

    &:hover {
      background: var(--el-fill-color-light);
    }

    &:focus-visible {
      outline: 2px solid var(--el-color-primary);
      outline-offset: 1px;
    }

    &.is-active {
      color: var(--el-color-primary);
      font-weight: 600;
      background: var(--el-color-primary-light-9);

      &::before {
        content: '';
        position: absolute;
        top: 50%;
        left: 3px;
        width: 3px;
        height: 16px;
        border-radius: 3px;
        background: var(--el-color-primary);
        transform: translateY(-50%);
      }
    }
  }

  .setting-main {
    display: flex;
    flex-direction: column;
    gap: 20px;
    min-width: 0;
  }

  .pane-head {
    &__title {
      font-size: 17px;
      font-weight: 600;
      color: var(--el-text-color-primary);
    }

    &__desc {
      margin-top: 4px;
      font-size: 13px;
      color: var(--el-text-color-secondary);
    }
  }

  .setting-pane {
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  /* 分组 */
  .setting-group {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .setting-group__head {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 15px;
    font-weight: 600;
    color: var(--el-text-color-primary);

    .el-icon {
      color: var(--el-color-primary);
      font-size: 17px;
    }
  }

  .setting-group__desc {
    margin: -4px 0 0 25px;
    font-size: 12.5px;
    color: var(--el-text-color-secondary);
  }

  .setting-card {
    padding: 0 22px;
    background: var(--el-bg-color);
    border: 1px solid var(--el-border-color-lighter);
    border-radius: var(--setting-radius);
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.02);
  }

  /* 设置行 */
  .setting-row {
    display: flex;
    align-items: center;
    gap: 20px;
    padding: 17px 0;

    & + .setting-row {
      border-top: 1px solid var(--el-border-color-extra-light);
    }

    &.is-stacked {
      flex-direction: column;
      align-items: stretch;
      gap: 10px;
    }
  }

  .setting-row__meta {
    flex: 1;
    min-width: 0;
  }

  .setting-row__title {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    font-weight: 600;
    line-height: 1.4;
    color: var(--el-text-color-primary);
  }

  .setting-row__desc {
    margin-top: 4px;
    font-size: 12.5px;
    line-height: 1.6;
    color: var(--el-text-color-secondary);
  }

  .setting-row__control {
    flex-shrink: 0;
    width: 440px;
    max-width: 55%;

    &.is-auto {
      width: auto;
      max-width: none;
    }
  }

  .setting-row.is-stacked .setting-row__control {
    width: 100%;
    max-width: none;
  }

  .row-icon {
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    border-radius: 10px;
    color: var(--el-color-primary);
    background: var(--el-color-primary-light-9);
    font-size: 17px;
  }

  /* 字段网格 */
  .setting-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px 32px;
    padding: 18px 0;
  }

  .setting-row + .setting-grid,
  .setting-grid + .setting-row {
    border-top: 1px solid var(--el-border-color-extra-light);
  }

  .setting-field {
    min-width: 0;
  }

  .setting-field__label {
    font-size: 14px;
    font-weight: 600;
    color: var(--el-text-color-primary);
  }

  .setting-field__desc {
    margin-top: 4px;
    font-size: 12.5px;
    line-height: 1.6;
    color: var(--el-text-color-secondary);
  }

  .setting-field__control {
    margin-top: 10px;
  }

  .number-field {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 10px;

    .el-input-number {
      flex: 1;
    }
  }

  .number-field__unit {
    flex: none;
    width: 20px;
    font-size: 13px;
    color: var(--el-text-color-secondary);
  }

  /* 图片上传行 */
  .image-field {
    display: flex;
    align-items: center;
    gap: 12px;

    :deep(.ele-upload-list) {
      flex: none;
    }

    .el-input {
      flex: 1;
      min-width: 0;
    }
  }

  /* 可视化配置编辑器 */
  .config-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .config-item {
    padding: 12px;
    border: 1px solid var(--el-border-color-lighter);
    border-radius: 8px;
    background: var(--el-fill-color-blank);
  }

  .config-item__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 10px;
  }

  .config-item__label {
    font-size: 13px;
    font-weight: 600;
    color: var(--el-text-color-regular);
  }

  .config-grid {
    display: grid;
    gap: 10px 14px;

    &.config-grid--2 {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    &.config-grid--3 {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }

  .config-field {
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-width: 0;

    label {
      font-size: 12px;
      line-height: 1.4;
      color: var(--el-text-color-secondary);
    }
  }

  .config-empty {
    padding: 18px;
    border: 1px dashed var(--el-border-color);
    border-radius: 8px;
    text-align: center;
    font-size: 13px;
    color: var(--el-text-color-secondary);
  }

  .config-add {
    width: 100%;
    margin-top: 10px;
    border-style: dashed;
  }

  .service-icon-field {
    margin-top: 10px;
  }

  .service-icon-legacy {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 8px;
    font-size: 12px;
    color: var(--el-text-color-secondary);
  }

  .service-icon-legacy__preview {
    display: inline-flex;
    flex: none;
    width: 24px;
    height: 24px;
    color: var(--el-text-color-regular);
  }

  :deep(.service-icon-legacy__preview svg) {
    width: 24px;
    height: 24px;
  }

  /* AI 使用范围 */
  .ai-usage {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 18px 0;
  }

  .ai-usage__meta {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .ai-usage__label {
    font-size: 13px;
    color: var(--el-text-color-secondary);
  }

  .tag-list {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .tag-chip {
    padding: 4px 12px;
    border: 1px solid var(--el-border-color-extra-light);
    border-radius: 999px;
    font-size: 12.5px;
    color: var(--el-text-color-regular);
    background: var(--el-fill-color-light);
  }

  /* 保存操作 */
  .setting-savebar {
    position: sticky;
    bottom: 0;
    z-index: 10;
    display: flex;
    align-items: center;
    gap: 16px;
    margin-top: 4px;
    padding: 12px 16px;
    border: 1px solid var(--el-border-color-lighter);
    border-radius: 12px;
    background: color-mix(in srgb, var(--el-bg-color) 88%, transparent);
    backdrop-filter: blur(8px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
  }

  .savebar-status {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    color: var(--el-text-color-secondary);
  }

  .status-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--el-color-warning);

    &.is-saved {
      background: var(--el-color-success);
    }
  }

  /* 文档编辑弹窗 */
  .doc-dialog__title {
    font-size: 17px;
    font-weight: 600;
    color: var(--el-text-color-primary);
  }

  .doc-dialog__desc {
    margin-top: 4px;
    font-size: 12.5px;
    color: var(--el-text-color-secondary);
  }

  .doc-dialog__footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .doc-dialog__footer-actions {
    display: flex;
    gap: 8px;
  }

  .ai-field__actions {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 8px;
  }

  /* 响应式 */
  @media (max-width: 1100px) {
    .store-setting__layout {
      grid-template-columns: minmax(0, 1fr);
    }

    .setting-nav {
      position: static;
      flex-direction: row;
      overflow-x: auto;
      padding: 6px;
    }

    .setting-nav__item {
      width: auto;
      padding: 9px 12px;
      white-space: nowrap;

      &.is-active::before {
        display: none;
      }
    }
  }

  @media (max-width: 768px) {
    .store-setting__hero {
      flex-wrap: wrap;
      padding: 16px;
    }

    .hero-tag {
      margin-left: 68px;
    }

    .setting-card {
      padding: 0 16px;
    }

    .setting-row {
      flex-direction: column;
      align-items: stretch;
      gap: 10px;
    }

    .setting-row__control {
      width: 100%;
      max-width: none;
    }

    .setting-grid {
      grid-template-columns: minmax(0, 1fr);
    }

    .config-grid--2,
    .config-grid--3 {
      grid-template-columns: minmax(0, 1fr);
    }

    .setting-savebar {
      flex-wrap: wrap;
    }
  }

  @media (max-width: 480px) {
    .hero-tag {
      margin-left: 0;
    }
  }
</style>
