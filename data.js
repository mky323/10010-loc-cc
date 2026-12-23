/* ============================================================
   节点雷达 · 数据与配置
   ------------------------------------------------------------
   【只改这里就能上线】
   1) SITE.contact  —— 填入 TG / WhatsApp 客服与群组链接，按钮会自动生效
   2) SITE.aff      —— 6 家 VPS 的专属推广链接（现在是已开通的真实链接）
   3) SITE.updated  —— 页面上的「更新于」
   4) AI 产品的 priceNote —— 想标参考价就填，留空则显示「联系客服询当日价」
   ============================================================ */

window.SITE = {
  name: '节点雷达',
  tagline: 'VPS · 机场 · AI 账号',
  url: 'https://10010.loc.cc/',
  updated: '2026-12-23',
  usdCny: 7.1,                       /* 美元套餐折算人民币仅用于排序与展示 */

  radar: { name: '羊毛雷达', url: 'https://look-ai.loc.cc/' },

  /* 客服通道：留空 = 按钮显示为「配置中」并在点击时提示，填好即自动变成可点链接 */
  contact: {
    tgService: 'https://t.me/tittwitt827',   /* TG 客服（已填：@tittwitt827） */
    tgGroup:   '',                   /* 例：https://t.me/your_group    —— TG 群组 */
    waService: '',                   /* 例：https://wa.me/8613800000000 —— WhatsApp 客服 */
    waChannel: ''                    /* 例：https://whatsapp.com/channel/xxxx —— WhatsApp 公告群 */
  },

  /* 6 家 VPS 主机商专属推广链接（27 条中的前 6 条） */
  aff: {
    racknerd:  'https://my.racknerd.com/aff.php?aff=22900',
    cloudcone: 'https://app.cloudcone.com/?ref=15070',
    bwh:       'https://bwh81.net/aff.php?aff=86521',
    dmit:      'https://www.dmit.io/aff.php?aff=31784',
    bitsflow:  'https://ccp.bitsflow.cloud/order/forms/a/ee3d16240705e63f',
    nosla:     'https://ccp.nosla.cloud/order/forms/a/f97e4b45a24c7db4'
  }
};

/* ============================================================
   01 · VPS 套餐
   brand / brandName：厂商；price + cur(USD|CNY) + cycle(year|quarter|month)
   pb：价位档 low | mid | ins（用于筛选与排序分组）
   q：快捷标签 id（见 QUICK）
   ============================================================ */

window.VPS_PLANS = [
  /* ---------- RackNerd ---------- */
  {
    brand: 'racknerd', brandName: 'RackNerd', region: '美国多机房', hot: true,
    title: '常驻低价年付 · 1C1G 保底款',
    cpu: '1 核', mem: '1 GB', disk: '24 GB SSD', traffic: '2 TB/月', line: '国际 BGP · 1Gbps',
    price: 11.29, cur: 'USD', cycle: 'year', pb: 'low', q: ['cheap-year'],
    note: '洛杉矶 DC02 / 圣何塞 / 西雅图 / 达拉斯 / 纽约 / 阿姆斯特丹多机房可选，全年不断货；12 月官网同步开放圣诞白嫖抽奖（免费填表抽 ROG 掌机 / AirPods Pro 3 / $50 余额）与黑五价返场 $10.99/年起。',
    tags: ['年付 $11.29', '续费同价', '圣诞活动']
  },
  {
    brand: 'racknerd', brandName: 'RackNerd', region: '美国多机房',
    title: '圣诞返场甜点 · 2C2.5G 5TB',
    cpu: '2 核', mem: '2.5 GB', disk: '45 GB SSD', traffic: '5 TB/月', line: '国际 BGP · 1Gbps',
    price: 18.29, cur: 'USD', cycle: 'year', pb: 'mid', q: [],
    note: '2026 圣诞黑五返场档位，45GB SSD + 5TB 月流量且续费同价，支持支付宝 / PayPal，性价比高于常规 $27.98 档。',
    tags: ['圣诞返场', '续费同价', '2 核 2.5G']
  },
  {
    brand: 'racknerd', brandName: 'RackNerd', region: '美国多机房',
    title: '入门爆款 · 1C1G 3TB',
    cpu: '1 核', mem: '1 GB', disk: '20 GB SSD', traffic: '3 TB/月', line: '国际 BGP · 1Gbps',
    price: 15.98, cur: 'USD', cycle: 'year', pb: 'low', q: ['cheap-year'],
    note: '新一代 ctrl 面板可一键装 Docker / n8n / Coolify；下单后按商家说明可在工单留言申请翻倍流量。',
    tags: ['年付 $15.98', 'ctrl 面板', '可翻倍流量']
  },
  {
    brand: 'racknerd', brandName: 'RackNerd', region: '美国多机房', hot: true,
    title: '甜点双核 · 2C2.5G 6TB',
    cpu: '2 核', mem: '2.5 GB', disk: '30 GB SSD', traffic: '6 TB/月', line: '国际 BGP · 1Gbps',
    price: 27.98, cur: 'USD', cycle: 'year', pb: 'mid', q: [],
    note: '折合每月约 $2.33，跑一个人小站、图床或轻量面板都够用；RAID-10 SSD。',
    tags: ['折 $2.33/月', '2 核 2.5G']
  },
  {
    brand: 'racknerd', brandName: 'RackNerd', region: '美国多机房',
    title: 'AI 面板款 · 2C2G 5TB',
    cpu: '2 核', mem: '2 GB', disk: '35 GB SSD', traffic: '5 TB/月', line: '国际 BGP · 1Gbps',
    price: 35.99, cur: 'USD', cycle: 'year', pb: 'mid', q: ['bigpipe'],
    note: '定位 n8n / Coolify / Portainer 一类自托管面板，完整 Root + SSH；再往上还有 4C4G（$59.99/年）档。',
    tags: ['自托管面板', '完整 Root']
  },

  /* ---------- CloudCone ---------- */
  {
    brand: 'cloudcone', brandName: 'CloudCone', region: '美国洛杉矶', hot: true,
    title: '圣诞闪购 · XMAS-SSD-1 (2C1G)',
    cpu: '2 核', mem: '1 GB', disk: '30 GB Pure SSD', traffic: '3 TB/月', line: '洛杉矶 MC · 1Gbps',
    price: 13.59, cur: 'USD', cycle: 'year', pb: 'low', q: ['cheap-year'],
    note: '2026 圣诞 12 Days of Christmas 闪购专场：洛杉矶 MC 机房纯 SSD + 2 核 1G，终身续费同价，支持支付宝余额下单；同场另有 XMAS-SSD-2（2C2G 60G / 4TB，$21.99/年）。',
    tags: ['圣诞闪购', '纯 SSD', '续费同价']
  },
  {
    brand: 'cloudcone', brandName: 'CloudCone', region: '美国洛杉矶', hot: true,
    title: '大盘入门 · 1C1G 50G',
    cpu: '1 核', mem: '1 GB', disk: '50 GB RAID-10', traffic: '3 TB/月', line: '洛杉矶 MC · 1Gbps',
    price: 12.24, cur: 'USD', cycle: 'year', pb: 'low', q: ['cheap-year'],
    note: '洛杉矶 Multacom 机房，支持支付宝；大盘款适合放备份、图床与小站，1 IPv4 + 3 IPv6。',
    tags: ['大盘', '支持支付宝']
  },
  {
    brand: 'cloudcone', brandName: 'CloudCone', region: '美国洛杉矶',
    title: '纯 SSD 主力 · 2C2G 5TB',
    cpu: '2 核', mem: '2 GB', disk: '30 GB Pure SSD', traffic: '5 TB/月', line: '洛杉矶 DC4 · 1Gbps',
    price: 23.99, cur: 'USD', cycle: 'year', pb: 'mid', q: [],
    note: 'DC4 纯 SSD、续费同价；默认 1 IPv4 + 3 IPv6，可装 Windows（需自备授权）。',
    tags: ['纯 SSD', '续费同价']
  },
  {
    brand: 'cloudcone', brandName: 'CloudCone', region: '美国洛杉矶',
    title: '高配纯 SSD · 4C4G 8TB',
    cpu: '4 核', mem: '4 GB', disk: '60 GB Pure SSD', traffic: '8 TB/月', line: '洛杉矶 DC4 · 1Gbps',
    price: 42.99, cur: 'USD', cycle: 'year', pb: 'mid', q: ['bigpipe'],
    note: '大流量档，适合多站点、下载分流或跑多人协作的中转；限量批次，售完等下轮。',
    tags: ['4 核 4G', '8TB 流量']
  },

  /* ---------- 搬瓦工 ---------- */
  {
    brand: 'bwh', brandName: '搬瓦工 BWH', region: '美国 / 多机房切换',
    title: '常规 KVM 40G · 预算首选',
    cpu: '3 核', mem: '2 GB', disk: '40 GB SSD', traffic: '2 TB/月', line: 'CN2 GT / 直连 · 1Gbps',
    price: 99.99, cur: 'USD', cycle: 'year', pb: 'ins', q: [],
    note: '洛杉矶 DC3 / DC8 / 弗里蒙特 / 纽约 / 荷兰等机房可在后台一键切换，适合既要稳定又不想上专线的场景。',
    tags: ['多机房切换', '年付 $99.99']
  },
  {
    brand: 'bwh', brandName: '搬瓦工 BWH', region: '美国 DC6 / DC9', hot: true,
    title: 'CN2 GIA-E 40G · 回国主力',
    cpu: '3 核', mem: '2 GB', disk: '40 GB SSD', traffic: '2 TB/月', line: 'CN2 GIA-E · 2.5Gbps',
    price: 89.99, cur: 'USD', cycle: 'quarter', pb: 'ins', q: ['relay', 'bigpipe'],
    note: '季付 $89.99（年付 $299.99），DC6 / DC9 / 日本软银 / 荷兰等 10+ 机房自由切换，晚高峰回程质量是它的招牌。',
    tags: ['CN2 GIA-E', '10+ 机房切换']
  },
  {
    brand: 'bwh', brandName: '搬瓦工 BWH', region: '日本大阪',
    title: '大阪 CN2 GIA · 低延迟',
    cpu: '2 核', mem: '2 GB', disk: '40 GB SSD', traffic: '500 GB/月', line: '大阪 CN2 GIA · 1.5Gbps',
    price: 49.99, cur: 'USD', cycle: 'month', pb: 'ins', q: ['relay', 'hk-jp'],
    note: 'Equinix 大阪机房，纯血 CN2 GIA，月付 $49.99（年付 $499.99）；日区落地与低延迟业务优先看这条。',
    tags: ['纯血 CN2 GIA', '月付']
  },

  /* ---------- DMIT ---------- */
  {
    brand: 'dmit', brandName: 'DMIT', region: '中国香港', hot: true,
    title: '香港 T1 大带宽 · 1C1G 1TB',
    cpu: '1 核 EPYC 7003', mem: '1 GB', disk: '20 GB SSD', traffic: '1 TB/月', line: 'Tier 1 国际 · 最高 10Gbps',
    price: 36.9, cur: 'USD', cycle: 'year', pb: 'low', q: ['hk-jp', 'bigpipe'],
    note: '香港 HKG.AS3 自营节点（EPYC 7003 · 最高 10Gbps 端口 · 含标准 DDoS 防护），另有 TINY 月付 $6.90/月起；⚠️ 注意这是国际互联线路，非大陆优化。',
    tags: ['香港', '最高 10Gbps', '非大陆优化']
  },
  {
    brand: 'dmit', brandName: 'DMIT', region: '中国香港',
    title: '香港 Pro · 三网 CN2 GIA',
    cpu: '1 核 EPYC', mem: '1 GB', disk: '20 GB NVMe', traffic: '500 GB/月', line: '三网 CN2 GIA · 1Gbps',
    price: 39.9, cur: 'USD', cycle: 'month', pb: 'ins', q: ['relay', 'hk-jp'],
    note: 'HKG.AS3.Pro.TINY：电信双向 CN2 GIA，另有 EB 版（联通 9929 + 移动 CMIN2，800GB 流量）同价可选。',
    tags: ['旗舰专线', '月付']
  },
  {
    brand: 'dmit', brandName: 'DMIT', region: '日本东京',
    title: '东京 Pro · 双程 CN2 GIA',
    cpu: '1 核 EPYC', mem: '1 GB', disk: '20 GB NVMe', traffic: '500 GB/月', line: 'CN2 GIA · 500Mbps',
    price: 29.9, cur: 'USD', cycle: 'month', pb: 'ins', q: ['relay', 'hk-jp'],
    note: 'TYO.Pro.TINY，Equinix TY8 机房；同系列还有 TYO.EB.TINY（软银 + CMIN2，$25.90/月）与 TYO.T1（国际大端口，$36.90/年）。',
    tags: ['东京', '低延迟']
  },
  {
    brand: 'dmit', brandName: 'DMIT', region: '美国洛杉矶',
    title: '洛杉矶 AN5 Premium · 4C4G',
    cpu: '4 核 EPYC 9005', mem: '4 GB', disk: '80 GB SSD', traffic: '5 TB/月', line: '三网 Premium · 10Gbps',
    price: 87.9, cur: 'USD', cycle: 'month', pb: 'ins', q: ['relay', 'bigpipe'],
    note: 'AMD EPYC 9005 + CN2 GIA + 10Gbps 端口，属于高配高价档；预算有限时同家 LAX.Pro / EB 的 WEE 档更常被抢。',
    tags: ['10Gbps', '高端档']
  },

  /* ---------- BitsFlowCloud ---------- */
  {
    brand: 'bitsflow', brandName: 'BitsFlowCloud', region: '中国香港', hot: true,
    title: '香港原生 IP · 1C2G 2TB',
    cpu: '1 核 铂金 8180', mem: '2 GB', disk: '30 GB SSD', traffic: '2 TB 双向/月', line: '国际 BGP · 2.5Gbps',
    price: 189, cur: 'CNY', cycle: 'year', pb: 'low', q: ['hk-jp', 'cheap-year'],
    note: '香港原生 IPv4 + IPv6，2.5Gbps 共享端口，适合需要香港原生 IP 做落地与解锁的场景；另有 2C4G（¥379/年）、4C8G（¥759/年）。',
    tags: ['原生 IP', '¥189/年']
  },
  {
    brand: 'bitsflow', brandName: 'BitsFlowCloud', region: '美国洛杉矶',
    title: '洛杉矶原生 IP · 1C1.5G 3TB',
    cpu: '1 核 Gold 6252', mem: '1.5 GB', disk: '15 GB NVMe', traffic: '3 TB 双向/月', line: '国际 BGP · 2.5Gbps',
    price: 89, cur: 'CNY', cycle: 'year', pb: 'low', q: ['cheap-year'],
    note: '美西原生 IP、NVMe 盘，年付门槛低，适合做多账号环境或轻量落地；下单前确认库存档位。',
    tags: ['¥89/年', 'NVMe']
  },
  {
    brand: 'bitsflow', brandName: 'BitsFlowCloud', region: '美国洛杉矶',
    title: '洛杉矶大带宽 · 2C2G 8TB',
    cpu: '2 核 Gold 6252', mem: '2 GB', disk: '40 GB NVMe', traffic: '8 TB 双向/月', line: '国际 BGP · 5Gbps',
    price: 189, cur: 'CNY', cycle: 'year', pb: 'mid', q: ['bigpipe'],
    note: '5Gbps 端口 + 8TB 双向流量，跑下载、分发或多人共享更从容；同系列 L 档 4C4G 16TB（¥299/年）。',
    tags: ['5Gbps', '8TB 双向']
  },
  {
    brand: 'bitsflow', brandName: 'BitsFlowCloud', region: '德国法兰克福',
    title: '法兰克福特惠 · 1C2G 6TB',
    cpu: '1 核 Gold 6252', mem: '2 GB', disk: '30 GB SSD', traffic: '6 TB 双向/月', line: '国际 BGP · 2.5Gbps',
    price: 129, cur: 'CNY', cycle: 'year', pb: 'low', q: ['cheap-year'],
    note: '德国原生 IP，预售价含 50% 赠流（原 4TB → 6TB）；做欧洲落地、邮件或备份节点更合适，回国延迟不占优。',
    tags: ['德国原生 IP', '含赠流']
  },

  /* ---------- NoSLA Cloud ---------- */
  {
    brand: 'nosla', brandName: 'NoSLA Cloud', region: '美国洛杉矶', hot: true,
    title: '洛杉矶 9929 / CMIN2 · 1C1G',
    cpu: '1 核 Gold 6252', mem: '1 GB', disk: '10 GB NVMe', traffic: '500 GB 双向/月', line: '9929 / CMIN2 · 200Mbps',
    price: 329, cur: 'CNY', cycle: 'year', pb: 'mid', q: ['relay'],
    note: '去程 CN2 / 9929 / CMIN2，回程 9929 / CMIN2，美国原生 IP；适合做美区落地 + 回国加速两头兼顾。',
    tags: ['精品三网', '原生 IP']
  },
  {
    brand: 'nosla', brandName: 'NoSLA Cloud', region: '美国洛杉矶',
    title: '洛杉矶入门 · 1C768M 300G',
    cpu: '1 核', mem: '768 MB', disk: '7 GB NVMe', traffic: '300 GB 双向/月', line: '原生 IP · 150Mbps',
    price: 179, cur: 'CNY', cycle: 'year', pb: 'low', q: ['cheap-year'],
    note: '最小杯，配置很轻：更适合放探针、面板、订阅转换一类小服务，别指望跑重负载。',
    tags: ['¥179/年', '轻量']
  },
  {
    brand: 'nosla', brandName: 'NoSLA Cloud', region: '日本东京',
    title: '东京三网双程 · 1C1G',
    cpu: '1 核 EPYC', mem: '1 GB', disk: '10 GB NVMe', traffic: '500 GB 双向/月', line: '三网双程精品 · 500Mbps',
    price: 699, cur: 'CNY', cycle: 'quarter', pb: 'ins', q: ['relay', 'hk-jp'],
    note: '季付 ¥699（中杯 2C2G ¥1399/季），三网双程精品线路，日区低延迟场景可选。',
    tags: ['东京', '季付']
  }
];

/* ============================================================
   02 · 机场（21 家全量）
   price / priceCny：起步参考价（用于排序）
   code：邀请码；url：专属邀请链接
   ============================================================ */

window.AIRPORTS = [
  {
    name: '赔钱机场', icon: '💸', hot: true, price: '¥1.5/月起', priceCny: 1.5,
    line: '直连 + Hysteria2', best: '应急备用 · 多订阅池兜底',
    desc: '极致低价的直连 / Hysteria2 机场，100G 入门档折合每月一杯水钱，适合当备用订阅或轻度网页浏览，主力使用建议另配一条专线。',
    tags: ['高性价比', '直连', '应急兜底'], q: ['high', 'direct'],
    code: '2WtEsYEN', url: 'https://pqjc.site/register?code=2WtEsYEN&cover=sfw'
  },
  {
    name: '杏花云', icon: '🌸', hot: true, price: '¥3/月起', priceCny: 3,
    line: '三网优化 · 全 1 倍率', best: '极致低价 · 流媒体解锁',
    desc: '老牌低价机场：约 ¥3/月给 200G，另有包年档折合每月 ¥1 左右；全节点 1 倍率不虚标，流媒体解锁能力在同价位里算强。',
    tags: ['高性价比', '全 1 倍率', '流媒体解锁'], q: ['high', 'unlock'],
    code: 'xOIfLj3T', url: 'https://216.236.61.23:8888/#/register?code=xOIfLj3T'
  },
  {
    name: '云起机场', icon: '☁️', hot: true, price: '¥29/月起', priceCny: 29,
    line: '日 / 台真实住宅家宽 IP', best: 'AI 解锁 · 住宅 IP 需求',
    desc: '主打日本、台湾真实住宅家宽 IP（非机房段），面向 ChatGPT / Claude / Gemini 一类对 IP 敏感的服务；含 Win/Mac 客户端与小火箭、Clash 导入，付款 1 天内可无理由退。',
    tags: ['住宅 IP', 'AI 解锁', '可退款'], q: ['unlock'],
    code: 'DY44NR', url: 'https://m.mingfeng-mall.xyz/?ref=DY44NR'
  },
  {
    name: '灯塔加速 DengTa', icon: '🗼', price: '¥30/月起', priceCny: 30,
    line: 'UCloud 企业级中继', best: '免折腾 · 全平台客户端',
    desc: '运营多年的老牌加速器，走 UCloud 企业级 BGP 中继，自带 Win / Mac / iOS / Apple TV 一键客户端；中高挡位也支持导出 Clash、小火箭订阅。',
    tags: ['自带客户端', '中转', 'Apple TV'], q: ['relay', 'unlock'],
    code: 'ezM7MVci', url: 'https://www.dengta12.com/reg?ref=ezM7MVci&utm_source=invite&utm_medium=referral&utm_campaign=web'
  },
  {
    name: 'VPN07', icon: '🛰', price: '¥9.9/月起', priceCny: 9.9,
    line: '独享深港 IEPL 专线', best: '一键客户端 · 多国节点',
    desc: '独享深港 IEPL 专线，覆盖 70+ 国 98 个节点，提供官方一键客户端（Win / Mac / iOS / 安卓 / Linux）；流量包 60–500G 可选，也支持永久流量包。',
    tags: ['IEPL 专线', '70+ 国', '一键客户端'], q: ['relay', 'unlock'],
    code: 'Fa9Curoo', url: 'https://vpn07.com'
  },
  {
    name: '小明Cloud', icon: '🐣', price: '¥5/月起', priceCny: 5,
    line: '三网精品优化', best: '大流量低价 · Clash 用户',
    desc: '三网精品线路，约 ¥5/月给 600G 流量（折合 ¥1 ≈ 120G），VLESS 协议可导入 Clash / 小火箭 / sing-box，是「便宜且量大」那一档。',
    tags: ['高性价比', '600G/月', 'VLESS'], q: ['high', 'bigpipe'],
    code: 'JtuKfFk2', url: 'https://lzy.xiaomingtg.com/#/register?code=JtuKfFk2'
  },
  {
    name: '熊猫Cloud', icon: '🐼', price: '¥6/月起', priceCny: 6,
    line: 'BGP 中转 · 多协议', best: '按量不限时 · 季付特惠',
    desc: '月付档从 ¥6/300G 起，另有 ¥66 的 600G 不限时流量包与季付特惠；协议支持 VLESS / Shadowsocks / Trojan，客户端兼容性好。',
    tags: ['按量不限时', '多协议', '季付特惠'], q: ['high', 'payg'],
    code: '227fCM4Q', url: 'https://103.73.220.147:8888/#/register?code=227fCM4Q'
  },
  {
    name: '宝云', icon: '💎', price: '¥4/月起', priceCny: 4,
    line: 'BGP 中转 · Hysteria2', best: '一次性流量包 · 低价入门',
    desc: '约 ¥4/200G 起，另有 ¥29 起的一次性流量包（用完再充、不按月清零），适合偶尔用、不想每月续费的场景；协议含 VLESS / SS / Hysteria2。',
    tags: ['按量不限时', '高性价比', 'Hysteria2'], q: ['high', 'payg'],
    code: 'm1kiCHm0', url: 'https://141.11.77.85:8888/#/register?code=m1kiCHm0'
  },
  {
    name: '安迪Cloud', icon: '⚡️', price: '¥5/月起', priceCny: 5,
    line: '娱乐专线 · 千兆', best: '4K 流媒体 · 包年便宜',
    desc: '¥5/月 100G、包年约 ¥30，无倍率套路；主打千兆娱乐专线与 Netflix 等流媒体原生解锁，VLESS 通用订阅，多设备共享友好。',
    tags: ['高性价比', '流媒体解锁', '包年便宜'], q: ['high', 'unlock'],
    code: 'KzFL59Hc', url: 'https://69.63.217.12/#/register?code=KzFL59Hc'
  },
  {
    name: '良心云', icon: '🤍', price: '¥6/月起', priceCny: 6,
    line: '中转 + 直连大带宽', best: '重度下载 · 大流量',
    desc: '约 ¥6/月给 1TB 月流量、3Gbps 突发端口，是「流量党」的价格平替；适合刷 4K、跑下载与分流，节点 20 台设备上限。',
    tags: ['大流量', '3Gbps', '中转'], q: ['bigpipe', 'relay'],
    code: 'xF7lqemu', url: 'https://xn--9kqz23b19z.com/#/register?code=xF7lqemu'
  },
  {
    name: '魔戒 MoJie', icon: '💍', price: '¥14.9 一次性', priceCny: 14.9,
    line: '按量计费 · 流量不过期', best: '自建 VPS 备用 · 防失联',
    desc: '按量计费代表：约 ¥14.9 买 130G，流量永不清零、用完再充；自建 VPS 玩家的「防失联备用机场」，不浪费月租。',
    tags: ['按量不限时', '永不过期', '备用'], q: ['payg'],
    code: 'kemExiB6', url: 'https://mojie.app/register?aff=kemExiB6'
  },
  {
    name: '九云', icon: '9️⃣', price: '¥6/月起', priceCny: 6,
    line: 'IEPL 专线 · 多协议', best: '低价专线 · 年付',
    desc: '¥6/150G 起，季付、年付与一次性流量包都有；IEPL 专线承载，VLESS / SS / Trojan 协议齐全，适合想要专线但预算有限的用户。',
    tags: ['低价专线', '按量不限时', '年付'], q: ['relay', 'payg'],
    code: '7sjtycBx', url: 'https://216.236.63.122/#/register?code=7sjtycBx'
  },
  {
    name: 'DiaBase', icon: '🧪', price: '$3.99/月起', priceCny: 28,
    line: 'BGP 中转 · Reality / Hy2', best: '先试用 · 无倍率计费',
    desc: '提供 3 天 50G 免费试用，PRO 档 $3.99/月含 100GB，全系 1:1 无倍率、不限速；VLESS Reality + Hysteria2 现代协议，带公开状态监控页，支持微信支付与 USDT。',
    tags: ['免费试用', '1:1 无倍率', 'Reality'], q: ['trial', 'relay'],
    code: '5XNvGSXA', url: 'https://panel.diabase.org/register?code=5XNvGSXA'
  },
  {
    name: 'Just My Socks', icon: '🧦', price: '$5.88/月起', priceCny: 42,
    line: '搬瓦工官方 CN2 GIA + 软银', best: '零跑路风险 · 免折腾',
    desc: '搬瓦工官方直营机场，走洛杉矶 CN2 GIA 与东京软银专线；IP 被墙由系统自动免费更换，适合最看重稳定与售后的人。',
    tags: ['官方直营', 'CN2 GIA', 'IP 自动更换'], q: ['relay', 'unlock'],
    code: '', url: 'https://justmysocks.net/members/aff.php?aff=40533'
  },
  {
    name: '肥猫云 FatCatCloud', icon: '🐱', price: '¥96/年起', priceCny: 8,
    line: '全专线 · 全场 1 倍率', best: '年付 ¥96 · 口碑稳',
    desc: '全专线、全场节点真实 1 倍率不虚标；年付轻量包约 ¥96/年（每月 60G），主力月付约 ¥20，主流 AI 与流媒体解锁齐全。',
    tags: ['年付 ¥96', '全专线', '1 倍率'], q: ['cheap-year', 'relay'],
    code: 'AsrNGxpC', url: 'https://fatcatcloud.cc/#/register?code=AsrNGxpC'
  },
  {
    name: '龙猫云 TotoroCloud', icon: '🌿', price: '¥15/月起', priceCny: 15,
    line: 'IPLC 专线 · 原生解锁', best: '家庭多设备 · TikTok',
    desc: '¥15/月起步的全 IPLC 专线机场，原生解锁 Netflix、Disney+、TikTok 与 ChatGPT，不限设备，家庭共享友好。',
    tags: ['IPLC 专线', '原生解锁', '不限设备'], q: ['relay', 'unlock'],
    code: '0J0Tw89YMto0', url: 'https://inv06.lmaff01.cc/register?aff=0J0Tw89YMto0'
  },
  {
    name: 'FlyingBird 飞鸟', icon: '🕊', price: '¥15/月起', priceCny: 15,
    line: '全线 IEPL 专线 · 不限速', best: '老牌海外团队 · 节假日常打折',
    desc: '老牌海外团队运营，全线 IEPL 专线，¥15/月即享千兆不限速与不限同时在线设备；节假日经常有年付折扣活动。',
    tags: ['全 IEPL', '不限设备', '节假日折扣'], q: ['relay', 'unlock'],
    code: '5D0p0sug', url: 'https://fbinv02.fbaff.cc/auth/register?code=5D0p0sug'
  },
  {
    name: '青云梯 QingYunTi', icon: '🪜', price: '¥96/年起', priceCny: 8,
    line: '全 IPLC 企业专线', best: '轻度使用 · 年付神车',
    desc: '¥96/年（每月 60G 全 IPLC 专线，折合 ¥8/月）的轻度档，以及 ¥25/月 150G 的主力档；晚高峰不限速，性价比口碑稳。',
    tags: ['年付 ¥96', 'IPLC 专线', '晚高峰稳'], q: ['cheap-year', 'relay'],
    code: 'CvIntWk7', url: 'https://qingyunti.pro/#/register?code=CvIntWk7'
  },
  {
    name: '云界线 YunJieXian', icon: '🧭', price: '¥19/月起', priceCny: 19,
    line: 'IEPL 专线 · 智能入口', best: '自动测速选线 · 流媒体',
    desc: '主打高性价比 IEPL 专线，自带智能最优入口自动测速匹配（防失联）；VLESS / SS 可一键导入 Clash 与小火箭，兼顾 4K 与 AI 解锁。',
    tags: ['IEPL 专线', '智能选线', '流媒体解锁'], q: ['relay', 'unlock'],
    code: 'wSdjX8az', url: 'https://bghdry.yunjie162.lol/#/register?code=wSdjX8az'
  },
  {
    name: 'Nexitally 奶昔', icon: '🥤', price: '¥123/月起', priceCny: 123,
    line: '唯云多线 IEPL 内网专线', best: '高端专线 · 商务办公',
    desc: '高端专线机场代表：全线自建唯云多入口企业级 IEPL 内网专线，晚高峰 8K 秒开，适合商务办公、金融行情与对稳定性极敏感的场景；单价也是这一档里最高的。',
    tags: ['高端专线', '唯云 IEPL', '晚高峰稳'], q: ['relay'],
    code: '', url: 'https://nxonearth.com/signupbyemail.aspx?MemberCode=6e51f3e439c94853b896cd5887fd0ec720261210101611'
  },
  {
    name: '一云梯', icon: '🪜', price: '以后台为准', priceCny: 30,
    line: '多地区中转节点', best: '国内支付 · 中文后台',
    desc: '多地区节点与月付套餐，注册后在国内后台自助选购，支持支付宝一类本地支付；具体线路、流量与价格以官网套餐页为准。',
    tags: ['中文后台', '支付宝', '中转'], q: ['relay'],
    code: 'oigxIoqQ', url: 'https://a05.1ytvipaffa07.cc/#/register?code=oigxIoqQ'
  }
];

/* ============================================================
   03 · AI 代充 / 成品号
   ============================================================ */

window.AI_PRODUCTS = [
  {
    name: 'ChatGPT Plus / Pro', icon: '🤖', hot: true,
    kinds: ['代充', '成品号', '独享号'],
    bullets: [
      '本人账号直接升级 Plus，聊天记录与项目不动；Pro 高价档按需询问',
      '成品号 / 独享号：已开通账号转让，交付含改密与邮箱说明',
      '官方订阅权益同步更新，网页、App、桌面端通用'
    ],
    priceNote: '联系客服询当日价'
  },
  {
    name: 'Claude Pro', icon: '📜',
    kinds: ['代充', '成品号'],
    bullets: [
      '本人账号升级 Claude Pro，长文档与项目知识库保留',
      '成品号为独立邮箱账号，交付时一并转移控制权',
      '适合长文写作、代码协作与 Claude Code 场景'
    ],
    priceNote: '联系客服询当日价'
  },
  {
    name: 'Cursor Pro', icon: '⌨️',
    kinds: ['代充', '成品号'],
    bullets: [
      '原账号升级 Cursor Pro，本地项目与设置不动',
      '成品号新号直发，附登录与初始化说明',
      '适合 AI 编程、多模型切换与团队协作提额度'
    ],
    priceNote: '联系客服询当日价'
  },
  {
    name: 'Gemini Advanced / Ultra', icon: '✨',
    kinds: ['代充', '成品号'],
    bullets: [
      'Google One AI 计划 / Gemini Advanced 升级，Ultra 档单独咨询',
      '成品号为独立 Google 账号，含邮箱控制权',
      '适合长上下文、图像视频生成与 Workspace 联动'
    ],
    priceNote: '联系客服询当日价'
  }
];

/* ============================================================
   04 · 免费信息（与羊毛雷达联动）
   ============================================================ */

window.FREE_PICKS = [
  {
    icon: '🖥', name: '免费主机与容器额度',
    desc: 'Cloudflare Workers / Pages、Render、Koyeb 长期免费档；慈云数据免绑卡领 4 台云主机、MonkeyCode 注册开 Debian 12 免费机 + 在线 Agent，适合先跑通再迁移。',
    url: 'https://look-ai.loc.cc/', top: true, tag: '免费额度'
  },
  {
    icon: '🌐', name: 'Gcore 免费 CDN · 1TB/月',
    desc: '€0/月免绑卡：1TB 全球流量 + 10 亿次请求 + 1 万次图片优化，含免费 SSL、基础 DDoS 与 210+ 边缘节点，首域名送基础 WAF（50 万次/月）。注意源站与访客双边计流量，超量 €0.01/GB；适合做图床、下载站或备用 CDN（非代理节点）。',
    url: 'https://gcore.com/cdn/free-content-delivery-network', top: true, tag: '免绑卡'
  },
  {
    icon: '🧭', name: 'Nomad · 1GB 免费 eSIM',
    desc: '新户免卡领 1GB / 3 天：支持中国大陆漫游与国际出口；需挂海外 IP 在 App 内领取，领后 15 天内激活有效。',
    url: 'https://www.getnomad.app/', tag: '免卡'
  },
  {
    icon: '🛰', name: 'GigSky · 100MB 免费 eSIM',
    desc: '免卡免实名领 100MB / 7 天：选中国区给 QR 二维码，手机或实体 eSIM 均可写入，可直接测漫游出口。',
    url: 'https://www.gigsky.com/', tag: '免卡'
  },
  {
    icon: '❄️', name: 'Eskimo · 250MB 全球 eSIM',
    desc: '注册填官方兑换码 FREE250MB 送 250MB 流量，永久不过期，覆盖 126+ 国家。',
    url: 'https://www.eskimo.travel/', tag: '兑换码'
  },
  {
    icon: '🎓', name: '学生认证与 .edu 邮箱',
    desc: '学生包、Gemini 学生版、GitHub Student Pack 的申请路径、验证方式与常见卡点。',
    url: 'https://look-ai.loc.cc/', tag: '学生'
  },
  {
    icon: '🧠', name: 'AI 大模型免费额度',
    desc: '新用户赠金、限免模型、试用期与 API credits 的汇总，附到期提醒。',
    url: 'https://look-ai.loc.cc/', tag: 'AI 额度'
  },
  {
    icon: '🎫', name: '机场试用与按量流量包',
    desc: '先试用再付款：3 天免费试用、一次性不过期流量包、限时体验码。',
    url: 'https://look-ai.loc.cc/', tag: '试用'
  }
];

/* 选机提示 */
window.VPS_TIPS = [
  '年付特价多为「续费同价」或首年价，下单前先确认续费价格与退款规则。',
  '标注「国际线路 / 非大陆优化」的机型适合建站与海外落地；回国访问优先 CN2 GIA / 9929 / CMIN2 / IEPL。',
  '价格与库存随时变动，限量批次售完后会换档，以商家结算页为准。',
  '机场类先月付试用，确认本地三网晚高峰速度后再考虑年付或大流量包。'
];

/* 快捷筛选标签（顶部 chips） */
window.QUICK = [
  { id: 'all', label: '全部' },
  { id: 'high', label: '高性价比' },
  { id: 'payg', label: '按量不限时' },
  { id: 'direct', label: '直连' },
  { id: 'relay', label: '中转 · 专线' },
  { id: 'hk-jp', label: '香港 / 日本' },
  { id: 'cheap-year', label: '年付低价' },
  { id: 'bigpipe', label: '大带宽' },
  { id: 'unlock', label: '流媒体 · AI' },
  { id: 'trial', label: '可试用' }
];

/* VPS 厂商筛选项 */
window.BRANDS = [
  { id: 'all', label: '全部厂商' },
  { id: 'racknerd', label: 'RackNerd' },
  { id: 'cloudcone', label: 'CloudCone' },
  { id: 'bwh', label: '搬瓦工' },
  { id: 'dmit', label: 'DMIT' },
  { id: 'bitsflow', label: 'BitsFlowCloud' },
  { id: 'nosla', label: 'NoSLA Cloud' }
];

/* VPS 价位筛选项 */
window.PRICE_BANDS = [
  { id: 'all', label: '全部价位' },
  { id: 'low', label: '入门年付' },
  { id: 'mid', label: '进阶年付' },
  { id: 'ins', label: '月付 / 高端' }
];
