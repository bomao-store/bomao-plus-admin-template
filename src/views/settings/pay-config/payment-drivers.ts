/**
 * 支付渠道驱动目录。
 *
 * driverType 与后端 internal/payment 各驱动读取的配置键保持一致，
 * 保存时仍序列化为 sys_pay_config.config 的 JSON 数组格式。
 */
export interface PayDriverField {
  /** 后端读取的配置键 */
  key: string;
  /** 表单显示名称 */
  label: string;
  /** 输入提示 */
  placeholder?: string;
  /** 是否必填 */
  required?: boolean;
  /** 输入类型 */
  type?: 'text' | 'textarea' | 'password';
  /** 文本域行数 */
  rows?: number;
  /** 配置说明，写入 config 数组的 summary */
  summary?: string;
}

export interface PayDriverOption {
  /** 驱动标识，保存到 sys_pay_config.driver */
  value: string;
  /** 显示名称 */
  label: string;
  /** 分组 */
  group: string;
  /** 新建时默认支付名称 */
  defaultName: string;
  /** 新建时默认说明 */
  defaultComment: string;
  /** 需要填写的配置项 */
  fields: PayDriverField[];
}

/** 回调与跳转地址是各渠道共用的配置 */
const callbackFields = (withReturn = true): PayDriverField[] => [
  {
    key: 'notify_url',
    label: '回调基础地址',
    required: true,
    placeholder: 'https://api.example.com（后端域名，不要带 /api）',
    summary: '支付平台异步通知的基础地址，后端会自动拼接回调路径'
  },
  ...(withReturn
    ? [
        {
          key: 'return_url',
          label: '跳转基础地址',
          placeholder: 'https://www.example.com（商城前台域名）',
          summary: '支付完成后跳回商城的基础地址'
        } satisfies PayDriverField
      ]
    : [])
];

const alipayFields = (): PayDriverField[] => [
  {
    key: 'app_id',
    label: '应用 APPID',
    required: true,
    placeholder: '请输入支付宝开放平台应用 APPID',
    summary: '支付宝开放平台应用 APPID'
  },
  {
    key: 'private_key',
    label: '应用私钥',
    required: true,
    type: 'textarea',
    rows: 4,
    placeholder: '请输入 RSA2 应用私钥，支持 PEM 或密钥工具生成的 Base64',
    summary: '支付宝开放平台生成的应用私钥'
  },
  {
    key: 'alipay_public_key',
    label: '支付宝公钥',
    required: true,
    type: 'textarea',
    rows: 4,
    placeholder: '请输入支付宝公钥，支持 PEM 或密钥工具生成的 Base64',
    summary: '用于校验支付宝异步通知签名'
  },
  {
    key: 'gateway_url',
    label: '网关地址',
    placeholder: '留空使用 https://openapi.alipay.com/gateway.do',
    summary: '支付宝开放平台网关地址'
  },
  ...callbackFields()
];

const epayFields = (): PayDriverField[] => [
  {
    key: 'app_id',
    label: '商户 ID (PID)',
    required: true,
    placeholder: '请输入易支付商户 PID',
    summary: '易支付商户 ID'
  },
  {
    key: 'app_key',
    label: '商户密钥',
    required: true,
    type: 'password',
    placeholder: '请输入易支付商户密钥',
    summary: '易支付商户密钥'
  },
  {
    key: 'gateway_url',
    label: '提交地址',
    required: true,
    placeholder: 'https://pay.example.com/submit.php',
    summary: '易支付网关提交地址'
  },
  ...callbackFields()
];

const xunhupayFields = (): PayDriverField[] => [
  {
    key: 'app_id',
    label: 'APPID',
    required: true,
    placeholder: '请输入虎皮椒 APPID',
    summary: '虎皮椒应用 APPID'
  },
  {
    key: 'app_key',
    label: '商户密钥',
    required: true,
    type: 'password',
    placeholder: '请输入虎皮椒商户密钥',
    summary: '虎皮椒商户密钥'
  },
  {
    key: 'gateway_url',
    label: '提交地址',
    required: true,
    placeholder: 'https://api.xunhupay.com/payment/do.html',
    summary: '虎皮椒支付网关地址'
  },
  {
    key: 'web_name',
    label: '网站名称',
    placeholder: '微信通道可选，默认使用系统名称',
    summary: '微信支付场景展示的网站名称'
  },
  ...callbackFields()
];

const cryptomusFields = (): PayDriverField[] => [
  {
    key: 'app_id',
    label: '商户 ID (Merchant)',
    required: true,
    placeholder: '请输入 Cryptomus Merchant ID',
    summary: 'Cryptomus 商户 ID'
  },
  {
    key: 'app_key',
    label: 'API Key',
    required: true,
    type: 'password',
    placeholder: '请输入 Cryptomus API Key',
    summary: 'Cryptomus API Key'
  },
  {
    key: 'gateway_url',
    label: '提交地址',
    required: true,
    placeholder: 'https://api.cryptomus.com/v1/payment',
    summary: 'Cryptomus 创建支付接口地址'
  },
  ...callbackFields()
];

const epusdtFields = (): PayDriverField[] => [
  {
    key: 'app_key',
    label: '通信密钥',
    required: true,
    type: 'password',
    placeholder: '请输入 Epusdt 通信密钥',
    summary: 'Epusdt 签名通信密钥'
  },
  {
    key: 'gateway_url',
    label: '提交地址',
    required: true,
    placeholder: 'https://your-epusdt-domain/api/v1/order/create-transaction',
    summary: 'Epusdt 创建交易接口地址'
  },
  ...callbackFields()
];

const tokenpayFields = (): PayDriverField[] => [
  {
    key: 'app_key',
    label: '通信密钥',
    required: true,
    type: 'password',
    placeholder: '请输入 TokenPay 通信密钥',
    summary: 'TokenPay 签名通信密钥'
  },
  {
    key: 'gateway_url',
    label: '提交地址',
    required: true,
    placeholder: 'https://your-tokenpay-domain/api/v1/order/create-transaction',
    summary: 'TokenPay 创建支付接口地址'
  },
  ...callbackFields()
];

export const PAY_DRIVER_OPTIONS: PayDriverOption[] = [
  {
    value: 'balance',
    label: '余额支付',
    group: '余额支付',
    defaultName: '余额支付',
    defaultComment: '钱包余额支付',
    fields: []
  },
  {
    value: 'alipay',
    label: '支付宝当面付（扫码）',
    group: '支付宝',
    defaultName: '支付宝',
    defaultComment: '支付宝当面付扫码支付',
    fields: alipayFields()
  },
  {
    value: 'alipay_pc',
    label: '支付宝电脑网站支付',
    group: '支付宝',
    defaultName: '支付宝PC',
    defaultComment: '支付宝电脑网站支付',
    fields: alipayFields()
  },
  {
    value: 'epay',
    label: '易支付 - 支付宝',
    group: '易支付',
    defaultName: '易支付支付宝',
    defaultComment: '易支付支付宝通道',
    fields: epayFields()
  },
  {
    value: 'epay_wxpay',
    label: '易支付 - 微信',
    group: '易支付',
    defaultName: '易支付微信',
    defaultComment: '易支付微信通道',
    fields: epayFields()
  },
  {
    value: 'epay_qqpay',
    label: '易支付 - QQ 钱包',
    group: '易支付',
    defaultName: '易支付QQ',
    defaultComment: '易支付 QQ 钱包通道',
    fields: epayFields()
  },
  {
    value: 'xunhupay',
    label: '虎皮椒 - 支付宝',
    group: '虎皮椒',
    defaultName: '虎皮椒支付宝',
    defaultComment: '虎皮椒支付宝通道',
    fields: xunhupayFields()
  },
  {
    value: 'xunhupay_wxpay',
    label: '虎皮椒 - 微信',
    group: '虎皮椒',
    defaultName: '虎皮椒微信',
    defaultComment: '虎皮椒微信通道',
    fields: xunhupayFields()
  },
  {
    value: 'cryptomus',
    label: 'Cryptomus - USDT (TRC20)',
    group: '加密货币',
    defaultName: 'Cryptomus USDT',
    defaultComment: 'Cryptomus USDT-TRC20 支付',
    fields: cryptomusFields()
  },
  {
    value: 'cryptomus_trx',
    label: 'Cryptomus - TRX',
    group: '加密货币',
    defaultName: 'Cryptomus TRX',
    defaultComment: 'Cryptomus TRX 支付',
    fields: cryptomusFields()
  },
  {
    value: 'cryptomus_eth',
    label: 'Cryptomus - ETH',
    group: '加密货币',
    defaultName: 'Cryptomus ETH',
    defaultComment: 'Cryptomus ETH 支付',
    fields: cryptomusFields()
  },
  {
    value: 'cryptomus_bnb',
    label: 'Cryptomus - BNB',
    group: '加密货币',
    defaultName: 'Cryptomus BNB',
    defaultComment: 'Cryptomus BNB 支付',
    fields: cryptomusFields()
  },
  {
    value: 'cryptomus_doge',
    label: 'Cryptomus - DOGE',
    group: '加密货币',
    defaultName: 'Cryptomus DOGE',
    defaultComment: 'Cryptomus DOGE 支付',
    fields: cryptomusFields()
  },
  {
    value: 'cryptomus_ltc',
    label: 'Cryptomus - LTC',
    group: '加密货币',
    defaultName: 'Cryptomus LTC',
    defaultComment: 'Cryptomus LTC 支付',
    fields: cryptomusFields()
  },
  {
    value: 'epusdt',
    label: 'Epusdt - USDT',
    group: '加密货币',
    defaultName: 'Epusdt',
    defaultComment: 'Epusdt USDT 支付',
    fields: epusdtFields()
  },
  {
    value: 'tokenpay',
    label: 'TokenPay - USDT (TRC20)',
    group: '加密货币',
    defaultName: 'TokenPay USDT',
    defaultComment: 'TokenPay USDT-TRC20 支付',
    fields: tokenpayFields()
  },
  {
    value: 'tokenpay_trx',
    label: 'TokenPay - TRX',
    group: '加密货币',
    defaultName: 'TokenPay TRX',
    defaultComment: 'TokenPay TRX 支付',
    fields: tokenpayFields()
  }
];

/** 根据驱动标识精确查找渠道定义 */
export function findExactPayDriver(value?: string): PayDriverOption | undefined {
  const driver = String(value ?? '').trim().toLowerCase();
  return PAY_DRIVER_OPTIONS.find((item) => item.value === driver);
}

function driverOption(value: string): PayDriverOption | undefined {
  return PAY_DRIVER_OPTIONS.find((item) => item.value === value);
}

/**
 * 根据驱动标识查找渠道定义。
 *
 * 同一种支付可以配置多个账户，但 driver 必须唯一（例如 alipay、alipay_2），
 * 后端按前缀识别驱动家族，因此这里也把带后缀的驱动映射回对应的表单。
 */
export function findPayDriver(value?: string): PayDriverOption | undefined {
  const driver = String(value ?? '').trim().toLowerCase();
  const exact = findExactPayDriver(driver);
  if (exact) {
    return exact;
  }
  if (driver.startsWith('alipay')) {
    return driverOption(
      driver.includes('_pc') || driver.includes('page')
        ? 'alipay_pc'
        : 'alipay'
    );
  }
  if (driver.startsWith('epay')) {
    if (driver.includes('wxpay') || driver.includes('wechat')) {
      return driverOption('epay_wxpay');
    }
    if (driver.includes('qqpay')) {
      return driverOption('epay_qqpay');
    }
    return driverOption('epay');
  }
  if (driver.includes('xunhu')) {
    return driverOption(
      driver.includes('wxpay') || driver.includes('wechat')
        ? 'xunhupay_wxpay'
        : 'xunhupay'
    );
  }
  if (driver.startsWith('cryptomus')) {
    if (driver.includes('_eth')) {
      return driverOption('cryptomus_eth');
    }
    if (driver.includes('_bnb')) {
      return driverOption('cryptomus_bnb');
    }
    if (driver.includes('_doge')) {
      return driverOption('cryptomus_doge');
    }
    if (driver.includes('_ltc')) {
      return driverOption('cryptomus_ltc');
    }
    if (driver.includes('_trx')) {
      return driverOption('cryptomus_trx');
    }
    return driverOption('cryptomus');
  }
  if (driver.startsWith('epusdt')) {
    return driverOption('epusdt');
  }
  if (driver.startsWith('tokenpay')) {
    return driverOption(
      driver.includes('trx') ? 'tokenpay_trx' : 'tokenpay'
    );
  }
  return undefined;
}
