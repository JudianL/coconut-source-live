/**
 * @name 两棵椰子树
 * @description 椰子音源 × 回避聚合 QQ 增强池：网易云 / 酷我 / QQ / 酷狗四平台，仅保留 1600k 及以上高清无损档位
 * @version 冬·冬至·母带v5.9
 * @author 椰椰 × 回避
 * @homepage https://github.com/Miao-moe/Coconut-Music-Source
 * @tx_cookie null
 * @wy_cookie null
 * @hyw_key null
 * @canxiang_token null
 * @wanfeng_key null
 * @yunmge_token null
 * @apizero_key null
 * @migu_wen_key null
 * @changelog
 *   - 冬·冬至·母带 v5.9（2027-01-02，四源 1600k 高清版）：
 *     1) 恢复酷我音乐（kw）与酷狗音乐（kg）的注册、初始化上报与完整后端池，音源顺序为 wy / kw / tx / kg；
 *     2) 清理低于 1600kbps 的档位：全平台移除 128k / 320k；网易云与酷狗移除普通无损 flac（约 900~1000kbps），
 *        保留 flac24bit / hires / atmos / atmos_plus / master 五档高清及以上档位；
 *     3) QQ 的 F000（《晴天》实测 1644kbps）与酷我 2000kflac（实测约 1647kbps）达到 1600k 门槛，予以保留；
 *        所有无损/高清后端码率闸门统一提高到 1600kbps，低于门槛拒绝并切换路由；
 *     4) 网易云、酷狗的高清档位映射去掉 lossless 回落，只接受 24bit / Hi-Res / 母带，
 *        酷我高清档统一映射 2000kflac；酷狗高清档优先走 MF·Thomas lossless 真 FLAC（实测 52.83MB≈1647kbps，2.5s 超时重试），
 *       星海酷狗母带作为后备；自动更新防降级逻辑不变。
 *   - 冬·冬至·母带 v5.8（2026-12-29，网易无损修复版）：
 *     1) 网易星海令牌端点 503、MF·Thomas 404、gdstudio 521、ikun 403，网易云官方匿名仅返回 320k MP3，
 *        导致网易《起风了》《平凡之路》flac / flac24bit / master 全部失败；
 *     2) 新增「迴·海棠网易无损」置于网易池首位：复用海棠网关签名票据解析网易 lossless / hires / jymaster / sky，
 *        实测两首回归曲目均返回 HTTP 206 + fLaC；flac 用 lossless，flac24bit/master 优先 jymaster（24bit FLAC），
 *        hires 优先 hires（不足时回落 jymaster/lossless），atmos/atmos_plus 优先 sky，逐级闸门拒绝有损；
 *     3) 移除已实测失效的 MF·Thomas 网易、gdstudio 网易、ikun 网易路由，保留星海网易、网易云官方（配置 @wy_cookie）、
 *        HYWmusic（配置 @hyw_key）作为后备；平台范围、纯无损音质列表、QQ 路由与自动同步规则不变；
 *     4) 海棠网关票据/解析单次请求超时收紧到 1.8s/1.6s 并各重试 1 次，避免偶发慢连接触发整个后端 10 分钟冷却。
 *   - 冬·冬至·母带 v5.7（2026-12-28，QQ 无损修复版）：
 *     1) vkeys 主/备端点、收集聚合、MF·Z 均已失效（503/超时/DNS/仅 m4a），QQ 无损三档全部失败；
 *     2) 新增「迴·海棠无损」置于 QQ 池首位：复用海棠网关签名票据（HMAC-SHA256）解析 QQ lossless，
 *        实测《晴天》F000 flac 55MB、Range 206 + fLaC 文件头；仅接受 lossless 档真 FLAC，
 *        更高档位不冒充，由原有质量降级链回落到 flac，避免把普通无损当母带；
 *     3) 移除已实测失效的 vkeys 主/备、MF·Z、收集聚合路由，保留 QQ官方vkey（配置 @tx_cookie 可出母带）
 *        与 HYWmusic（配置 @hyw_key）作为高阶后备；平台、音质列表、自动同步规则不变；
 *     4) 网易星海令牌端点偶发 503 超时：令牌请求超时 4s→1.8s，失败后 60 秒内不再重复空等，
 *        让 gdstudio 等真 FLAC 无损路由在 7 秒预算内稳定接手，避免母带档巡检被拖超时。
 *   - 冬·冬至·母带 v5.6（2026-12-28，纯无损档位版）：
 *     1) 音质列表去掉 128k、320k 两档，QQ音乐与网易云音乐仅保留 flac / flac24bit / hires / atmos / atmos_plus / master；
 *     2) 最低默认档位改为 flac，无损降级链只包含无损/母带档位，不再向 320k/128k 有损档回退；
 *     3) 仅保留 QQ/网易双平台、原有取链路由、真 FLAC 闸门与防降级自动同步逻辑同 v5.5。
 *   - 冬·冬至·母带 v5.5（2026-12-27，自动同步修复版）：
 *     1) 修复多线路清单竞速导致版本来回降级：不再采用「第一个返回的清单」，改为收集全部线路结果后选取版本号最高的有效清单；
 *     2) 增加版本号单调校验（v5.10 > v5.9 > v5.4 > v5.3 > v5.2），远端版本不高于本地时一律忽略，禁止 5.4 被旧缓存的 5.2/5.3 覆盖；
 *     3) 更新地址只使用清单内指向不可变 release 的 cdn_url/url，不再回退可变的 latest.js，避免下载到错版；
 *     4) 音源范围、QQ/网易取链与无损/母带闸门同 v5.4，未改动。
 *   - 冬·冬至·母带 v5.4（2026-12-27，自动同步版）：
 *     1) 音源范围收敛为仅 QQ音乐（tx）与网易云音乐（wy）两个平台，移除酷我（kw）、酷狗（kg）、咪咕（mg）的注册与初始化；
 *     2) 仅保留两平台原有的无损/母带路由、档位闸门与自动同步逻辑，其他平台不再出现在 LX 音源列表中；
 *     3) 自动巡检同步改为仅验证网易云、QQ音乐双平台的 flac / flac24bit / master 真 FLAC。
 *   - 冬·冬至·母带 v5.3（2026-12-27，自动同步版）：
 *     1) 加固自动同步：更新清单改为多线路并行竞速（fastly/testingcf/cdn/gcore 四个 jsDelivr 镜像
 *        + raw GitHub），任一线路返回有效 version.json 即刻触发，不再被单条线路超时拖住；
 *     2) 更新包下载优先使用 version.json 的 cdn_url（豆包 CDN，国内稳定可达），缺失或失败时回退 url；
 *     3) 音源取链、无损闸门与其余逻辑同 v5.2，未改动。
 *   - 冬·冬至·母带 v5.2（2026-12-27，自动同步版）：
 *     1) 修复网易云全线路失效：原 5 条网易后端（MF·Thomas 接口 404、gdstudio 超时、ikun 403、
 *        官方匿名仅返有损、HYW 未配置）全部取不到无损，flac 请求被降级成 320k MP3；
 *     2) 新增「迴·星海网易母带」并置于网易池首位：复用 yy.kxwa.top 自建通道（与星海酷狗/酷我共用
 *        xh3 令牌与 X-Client），source=wy 按 songmid 直出网易无损 FLAC（flac/hires/master 实测
 *        真 fLaC），带 quality/quality_fallback/format/br 档位闸门，拒绝有损与降级冒充；
 *     3) 音质映射：flac→flac、flac24bit→master、hires→hires、master→master、atmos/atmos_plus→atmos、
 *        320k/128k 原样；其余四个平台与 5.1 逻辑不变，全平台无损闸门保留。
 *   - 冬·冬至·母带 v5.1（2026-12-22，自动同步版）：
 *     1) 音源取链逻辑与母带 v5 完全一致（五平台无损/母带、网易防 MP3 冒充、咪咕 ZQ24、全路由无损闸门）；
 *     2) 新增轻量自动同步检查：初始化后读取公开分发库 version.json，发现版本变化时通过宿主
 *        updateAlert 事件上报 updateUrl；配合瓜子音乐 3.1.18-auto 补丁可静默替换为新版，无需手动点更新；
 *     3) 宿主不支持 updateAlert（普通 LX 播放器）时自动跳过，不影响任何播放功能。
 *   - 冬·冬至·母带 v5（2026-12-22）：
 *     1) 修复网易云「无损档返回 MP3」：网易云官方响应新增 level/type/br 档位闸门（如请求 lossless 却返回
 *        exhigh/mp3 直接判内容错误），自动落到 gdstudio 等可出真 FLAC 的路由；gdstudio 及其余网易兜底路由
 *        同样增加无损格式校验。
 *     2) 修复「大师/母带档被当成普通无损」：不再把 hires/atmos/atmos_plus/master 一律压成 flac24bit；
 *        保留请求档位并按平台分档映射（QQ vkeys 母带、网易 jymaster/hires、咪咕 ZQ24 24bit FLAC），
 *        母带/大师档优先取真母带/高解析，无更高档时再按候选项无损兜底，但全程拒绝有损文件。
 *     3) 咪咕高音质改走 ZQ24（24bit FLAC）：探测可用则直出 24bit，不可用再回退 SQ 无损；全咪咕路由
 *        无损档只接受 FLAC，拒收 MP3/AAC。
 *     4) QQ/酷狗/网易/咪咕所有兜底路由统一拒绝无损档 MP3/AAC 直链；酷我 v4 无损修复完整保留；
 *        移除实测持续 503/连接超时的「残像WY」，避免网易母带档试错拖垮时间预算。
 *   - 冬·冬至·母带 v4（2026-12-22）：
 *     1) 解决「酷我音质低」：新增首选后端「迴·星海酷我无损」，走 yy.kxwa.top 自建后端按 rid 直出
 *        真 FLAC（实测《晴天》《起风了》《夜曲》均返回 fLaC 文件头）；实返 quality/format 未达请求档
 *        或命中 quality_fallback 时判内容错误，换下一条路由。
 *     2) 修正酷我 flac24bit/hires/atmos/master 请求 4000kflac 实测降级返回 AAC 48k / mflac 的问题：
 *        酷我手机版/官方全高音质档统一改为 2000kflac，并按响应 format/bitrate 核验必须为 flac。
 *     3) 酷我全后端接入统一档位闸门：无损/高音质档拒收 MP3/AAC 等有损直链；修正「云萌阁酷我」
 *        无损优先顺序（原先先挑 128k 且无匹配时兜底取列表首个低音质链接）。
 *   - 冬·大雪·母带 v3（2026-12-16）：
 *     1) 解决「酷狗音质低」：新增首选后端「迴·星海酷狗母带」，走 yy.kxwa.top 自建后端
 *        （token.php 签发 xh3 令牌，按 songmid/hash 直出酷狗文件）。实测晴天 flac 31.6MB /
 *        hires 55.4MB / master 121.7MB，均为真 FLAC（206 + fLaC），单次取链 200~500ms。
 *        档位映射：128k/320k/flac 原样，flac24bit（含 master/hires/atmos）→ master 母带，
 *        带档位闸门：实返 quality 低于请求档判内容错误换路由。
 *     2) 移除实测恒失败的「酷狗v5签名」（无登录态恒返回“需要会员/付费”）与「酷狗官方」
 *        （恒无数据），酷狗池只剩：星海酷狗母带 → MF·Thomas 酷狗 → HYWmusic。
 *     3) 其余平台与后端逻辑零改动。
 *   - 冬·大雪·母带 两棵椰子树 v2（2026-12-13）：
 *     1) 解决「QQ 音质低」：新增首选后端「迴·vkeys母带」，改用 vkeys 旧版
 *        /music/tencent/song/link 接口，实测可直出 F000(1644kbps)/AI00(5549kbps)
 *        真无损与母带，免 Cookie，https 实测 206 + fLaC 文件头、单曲 186MB。
 *     2) 加了 kbps 闸门：实返码率低于该档下限直接判失败，交给下一条路由，
 *        避免「点了母带却拿到 128k」；无损档必须 .flac 结尾。
 *     3) 精简后端池：回避那批已死/降级接口（ygking、317ak、星海主备、溯音、
 *        lxmusic88、xcvts、妖狐、聚合API、Huibq、FFAPI、柳云、HelloWorld、玉宁熙、
 *        vkeys v2、QQ越权）实测要么 DNS 不通、要么只给 RS 试听，全部移除；
 *        收集聚合仅作 128k 兜底放在队尾。QQ 池从 18 条收敛到 7 条，取链更快。
 *   - 冬·大雪 两棵椰子树（2026-12-13）：
 *     1) 主体沿用椰子音源春·清明链路（五平台、冷却、时间预算、降音质顺序兜底全部保留），
 *        并入回避聚合的 QQ 专用后端：QQ越权三重策略、溯音、
 *        HelloWorld、xcvts、玉宁熙、收集聚合、lxmusic88、Huibq、聚合API、
 *        妖狐、柳云、FFAPI、星海备，QQ 后端数量 4 → 18（v2 已按实测收敛到 7）。
 *        回避原文里的 ygking / 317ak / 星海主 三个域名已无法解析，未并入。
 *     2) 统一收口 hbWrap：所有并入后端共用一层结果校验（http(s) 协议、RS 试听过滤、
 *        无损档拒收 MP3 降级），失败按内容错误处理，不触发全局冷却。
 *     3) 去掉原文 _u() 字符偏移混淆，接口地址全部明文，方便自行替换域名。
 *     4) 修正 QQ越权 档位：flac24bit/hires/atmos 由 RS01（60 秒试听前缀）改为 AI00，
 *        避免把试听片段当无损返回；星海备按新版接口补上 name 参数。
 *   - 春·清明 Walnut 移动端 QQ 播放适配（2026-12-05）：
 *     1) 根据 WalnutBai/lx-lxwalnut-music-mobile 源码，新增 master/atmos_plus/atmos/hires
 *        请求档识别并映射母带优先链；保留标准 LX flac24bit，未知档不再直接掉到 128k。
 *     2) 补齐 Z·QQ 数字 songId 搜索转换 songmid/strMediaMid，兼容 meta 嵌套、tx_ 前缀和
 *        strMediaMid 缺省；MF·Z 搜索与取链接口均改为 HTTPS。
 *     3) Walnut 主流程默认 8 秒超时，脚本总预算从 9.5 秒降到 7 秒，给桥接和播放器留出余量。
 *     4) 使用客户端同款 Android UA 验证免费/VIP/纯数字 ID：Range 206、文件签名正确、
 *        ffprobe 可解码且时长完整；master/atmos_plus/atmos/hires 与标准四档均通过。
 *   - 春·春分 全平台母带优先与 QQ VIP 修复（2026-12-05）：
 *     1) 最高档统一按 Master → Hi-Res/臻品 → Lossless 尝试；新增 Thomas 网易
 *        wy_song_kw 母带后端，《海阔天空》超清母带实测 181,756,578 字节；
 *        网易官方与酷我/酷狗 Thomas 均按 jymaster/hires/lossless 逐级尝试。
 *     2) QQ vkeys 前置，修正 128/320/SQ/最高档代码并统一 HTTPS；16 为 AI 人声消音，已移除。
 *        实测 VIP《一笑倾城》128k/320k/FLAC/臻品全景声四档均取得完整直链。
 *     3) QQ 官方登录请求从 @tx_cookie 提取 uin/loginType，避免 Cookie 与空 uin 不一致；
 *        母带/VIP 可用范围仍取决于上游歌曲和账号权限。
 *     4) 上游静默返回 M500/M800 等有损文件时，不再冒充母带或无损；脚本固定命名 coconut.js。
 *   - 春·惊蛰 MF 转 LX 与结构优化（2026-12-05）：
 *     1) 移植并实测五个 MF 上游：Z·QQ、Thomas·酷我/酷狗、咪咕 PC、温·咪咕；
 *        仅移植 getMediaSource 所需逻辑，不依赖 axios、不远程执行插件代码。
 *     2) 修复 QQ 官方文件名的 mediaMid 误用，修复酷狗 v5 key 签名参数；
 *        新增统一后端注册表，URL 缓存从 6 小时缩短至 15 分钟，避免签名过期。
 *     3) 增加完整降音质链、单后端硬超时与同请求故障路由跳过；内容缺失、
 *        未配置或无权限不再触发全局冷却，避免一首 VIP 歌曲拖垮整个后端。
 *     4) 全局过滤 QQ RS 试听片段；咪咕 PC 按 MF 原逻辑转换 PQ/HQ/SQ/ZQ24 路径。
 *   - 春·雨水 兜底链重写（2026-11-21）：
 *     1) 废除首两后端并发竞速（promiseAny），改为严格按实测可用性排序的顺序兜底——
 *        竞速会把最慢后端的超时叠加进每次取链，导致超过播放器取链窗口而「测试接口失败」；
 *     2) 实测可用后端前置（酷我手机版/官方、网易云官方 EAPI、gdstudio、ikun、酷狗v5签名），
 *        需要填 API/Token 的后端（@apizero_key/@yunmge_token/@hyw_key 等）统一放到队尾；
 *     3) 新增日志输出系统：时间戳+级别+平台标签，环形缓冲最近 300 条，控制台实时输出，
 *        在脚本控制台执行 __coconutLog.dump() 可导出全部日志；
 *     4) 新增失败冷却机制：某后端失败后 10 分钟内自动跳过（全部冷却时忽略冷却照常尝试），
 *        避免每次播放都重复撞死接口；
 *     5) 新增单次请求 9.5 秒时间预算，超预算立即返回已收集的错误摘要，不再无限拖长；
 *     6) 音质降级链简化为「请求音质 → 128k」两轮，减少无效重试；
 *     7) 实测下线后端清理：念心(nxinxz)系列 404、晚风(nonebot)路由 404、远梦(mmp)停服、
 *        长青海棠停止服务、星海(zddyr)失联、笒鬼鬼 Cloudflare 521、ygking/HelloWorld/apibyte 失联、
 *        旧版 FishAPI 签名接口无响应、酷我流媒体服务器音质参数已变更（直链无法校验，移除）；
 *     8) HYWmusic 内置卡密已失效（401 卡密不存在），改为 @hyw_key 用户填写；残像支持
 *        @canxiang_token 覆盖；云萌阁内置 token 实测仍有效；
 *     9) 来源顺序调整为 网易、酷我、QQ、酷狗、咪咕（可用源优先显示）。
 *   - 春·立春 椰子音源首版（由 新星澜音乐源 v0.0.14 改版而来，原项目 Miao-moe/Stellarwave-Music-Source，
 *     原作者 曦&無名&云汀（Miao-moe）；版本号采用「季·节气」制，自二十四节气之首「立春」起）。
 *   - 配置项说明：@tx_cookie / @wy_cookie 为可选平台 Cookie（解锁高音质，按账号权限）；
 *     @hyw_key（HYWmusic 卡密）/ @canxiang_token（残像 API）/ @wanfeng_key / @yunmge_token /
 *     @apizero_key 填写后优先使用你的密钥，不填写则使用内置加密默认值（若有）；这些后端
 *     均排在实测可用后端之后，不填写也不影响主力链路。咪咕官方接口与自建 H5 v2.4 的
 *     token/防爬头均为内置固定配置，不需要用户填写。
 */

const { EVENT_NAMES, request, on, send, utils, env, version, currentScriptInfo } = globalThis.lx

// ==================== 基础工具 ====================
const httpFetch = (url, options = {}) => new Promise((resolve, reject) => {
  request(url, options, (err, resp) => {
    if (err) return reject(err)
    let body = resp.body
    if (typeof body === 'string') {
      try { body = JSON.parse(body) } catch (e) { /* 保留原始字符串 */ }
    }
    resolve({ body, statusCode: resp.statusCode, headers: resp.headers || {} })
  })
})

const md5 = (str) => utils.crypto.md5(str)

const randomGuid = () => {
  const hex = '0123456789abcdef'
  let guid = ''
  for (let i = 0; i < 32; i++) guid += hex[Math.floor(Math.random() * 16)]
  return guid
}

const objToForm = (obj) => Object.keys(obj || {})
  .map(k => encodeURIComponent(k) + '=' + encodeURIComponent(obj[k]))
  .join('&')

// ==================== 密钥保险库 ====================
// 设计约定（勿改逻辑）：脚本正文全部明文可读，只有 API 密钥/Token 不以明文出现，
// 统一以「XOR(VAULT_SEED) + Base64」形式存放在 KEY_VAULT，运行时由 unlockKey 还原。
// 注意：该方案用于避免密钥被扫描工具直接命中，属于混淆存储，无法对抗刻意逆向。
const VAULT_SEED = 'StellarWave@2026#vault'
const B64_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'

const b64Decode = (str) => {
  const clean = String(str || '').replace(/=+$/, '')
  const bytes = []
  let bits = 0
  let acc = 0
  for (let i = 0; i < clean.length; i++) {
    const idx = B64_ALPHABET.indexOf(clean.charAt(i))
    if (idx < 0) continue
    acc = (acc << 6) | idx
    bits += 6
    if (bits >= 8) {
      bits -= 8
      bytes.push((acc >> bits) & 0xff)
    }
  }
  return bytes
}

const unlockKey = (packed) => {
  const bytes = b64Decode(packed)
  let out = ''
  for (let i = 0; i < bytes.length; i++) {
    out += String.fromCharCode(bytes[i] ^ VAULT_SEED.charCodeAt(i % VAULT_SEED.length))
  }
  return out
}

const KEY_VAULT = {
  wanfeng: 'ZRdXXFhXR29YTwd0BgMFVxFOVBAOTGZEVl1eBRE0BEc=',     // 晚风 API 默认密钥
  yunmge: 'MgQMQVwHRjRYTlJ0AFVRUxNGAkMPQmsWVQ4NB0M0UkRVcQZTUFUWFQVHXhVgQVVeCgRLbg==', // 云萌阁默认 token
  miguToken: 'GBsLCQcOOzsOAAA5XUVyBBNEV1tCWn1aXFVBPg==',       // 自建咪咕 H5 v2.4 token
  miguKoneko: 'GhgKGgkYHSI=',                                   // 固定防爬 header: Koneko
  miguYnx: 'GhgKGgkYHSI=',                                      // 固定防爬 header: ynx
  miguDes: 'YURXWiUNHSEEDwo1e0dTWFdPWDwYUyAnKiMjLj0kERMGKVNc',  // 固定防爬 header: des
  miguWen: 'ZUQHXFhQQTJSE1VwU1VRVEdDV0dZQzVCVQlUUUEyUUQ=',       // 温·咪咕公共接口 key
  canxiang: 'MBULFAUAHDA+AgorV15tBBNEVw==',                     // 残像 API token
  miguAppToken: 'a0BdWFxQQmdRR1Z0AgICBhZOVEdYQGZNVlhYJEdjVUdWcAcCBHcXT1JHWUVkNVBZX1VGE1Y3UHYGAwZzFkNVQF9GZ0RTVFtVRWNWRlYBAHYAcBRGV0RbR2RHUlxaJ0VlVkJXBQR0BA8VQVZAXjFlR1MpXidEElJGVnABAAEHETBVRVpGYE1WWlpTQWBXQFZ0AQIEBRBAUkdaQGBAVlxfWEFiUk9WcwQGBAAVQlJGX0JlQFZYX1BBblJPVnkBAAEFEEZRRlxEY0BVXlVZNxYnNFV0AgACABBEUkdfRGBEVl5fVUJiUUZUdgZ0BgEWT1JAWTVnQFNfW1lGE1JEUQUECAZzF0JVTF9GZzJQW1lXRBVVM1BxdHYCBhFGVkxZRmVHJ1UtUkFkIEJQeAJ1AwVnMlYzXkxrRlUtVCNLYFlOI3MCAAQEZUBRR1kyEkRdLipQQhQiQyR4c3ECAg==', // 咪咕官方 listen-url v2.4 设备 token
  miguAversionid: 'FzJcWFRYSm5YRSR1cwIKdxVCWENUNWoyIVwtJTNnVkJccwsHCgEbNCJGVTAXQycvWlkxYllCJHFwcXNwYE9XMC9BakddKFQlShIlRyR0CwALAho3WTNVMRFCXVxVWEVlWEAhBnYAdgUaRyVDLTYRN1NVVVNKFiVGJ3UFdAsPFEFYNi9MEUxdLyglNxQkM115BAIKcBtPIERURmQxXFRaJ0tjWEFdAXYDCwRiQSBHVUVlNVxeVCAzY1lBXXELCQUBGjU=', // 咪咕官方 listen-url v2.4 aversionid
}

// ==================== 头部配置解析（用户填写优先，默认值兜底） ====================
const currentScript = currentScriptInfo
  ? currentScriptInfo.rawScript
  : (typeof document !== 'undefined' ? (document.currentScript ? document.currentScript.textContent : '') : '')

const parseHeader = (str) => {
  const comment = /^\/\*\*(?:.|\n)+?\*\//.exec(str)
  const source = comment ? comment[0] : String(str || '')
  const result = {}
  const pairs = [
    { key: 'tx_cookie', regex: /\*\s*@tx_cookie\s+(.+)/ },
    { key: 'wy_cookie', regex: /\*\s*@wy_cookie\s+(.+)/ },
    { key: 'hyw_key', regex: /\*\s*@hyw_key\s+(.+)/ },
    { key: 'canxiang_token', regex: /\*\s*@canxiang_token\s+(.+)/ },
    { key: 'wanfeng_key', regex: /\*\s*@wanfeng_key\s+(.+)/ },
    { key: 'yunmge_token', regex: /\*\s*@yunmge_token\s+(.+)/ },
    { key: 'apizero_key', regex: /\*\s*@apizero_key\s+(.+)/ },
    { key: 'migu_wen_key', regex: /\*\s*@migu_wen_key\s+(.+)/ },
  ]
  for (const { key, regex } of pairs) {
    const match = regex.exec(source)
    const val = match ? match[1].trim() : ''
    result[key] = (!val || val === 'null') ? '' : val
  }
  return result
}

const config = parseHeader(currentScript)

const TX_COOKIE = config.tx_cookie
const WY_COOKIE = config.wy_cookie
const HAS_TX_COOKIE = !!TX_COOKIE
const HAS_WY_COOKIE = !!WY_COOKIE

// 用户密钥优先，内置加密默认值兜底
const WANFENG_KEY = config.wanfeng_key || unlockKey(KEY_VAULT.wanfeng)
const YUNMGE_TOKEN = config.yunmge_token || unlockKey(KEY_VAULT.yunmge)
const APIZERO_KEY = config.apizero_key || ''
const MIGU_WEN_KEY = config.migu_wen_key || unlockKey(KEY_VAULT.miguWen)

// 自建咪咕 H5 v2.4：维护者固定接口，带固定防爬 headers，不需要用户填写（v0.0.12 约定）
const MIGU_H5V24_BASE = 'http://111.170.163.118:3037/migu/url/h5v2.4'
const MIGU_H5V24_TOKEN = unlockKey(KEY_VAULT.miguToken)
const MIGU_H5V24_KONEKO = unlockKey(KEY_VAULT.miguKoneko)
const MIGU_H5V24_YNX = unlockKey(KEY_VAULT.miguYnx)
const MIGU_H5V24_DES = unlockKey(KEY_VAULT.miguDes)

// 咪咕官方 listen-url（2026-11-21 实测接口在线；v2.4 内置设备 token 过期时返回软拒，保留兜底）
const MIGU_APP_V24 = 'https://app.c.nf.migu.cn/MIGUM2.0/strategy/listen-url/v2.4'
const MIGU_APP_V22 = 'https://app.c.nf.migu.cn/MIGUM2.0/strategy/listen-url/v2.2'
const MIGU_APP_TOKEN = unlockKey(KEY_VAULT.miguAppToken)
const MIGU_AVERSIONID = unlockKey(KEY_VAULT.miguAversionid)

// 其余密钥（卡密/token 同样只走保险库或用户填写；HYW 内置卡密 2026-11-21 实测 401 失效，
// 春·雨水起改为 @hyw_key 用户填写，不填写则自动跳过该后端）
const HYW_CARD_KEY = config.hyw_key || ''
const CANXIANG_TOKEN = config.canxiang_token || unlockKey(KEY_VAULT.canxiang)
const HYW_API_BASE = 'http://103.79.184.97'

// ==================== 日志输出系统 ====================
// 控制台实时输出（桌面端开发者工具 / 移动端日志页可见），同时保留最近 300 条环形缓冲；
// 在脚本控制台执行 __coconutLog.dump() 导出全部日志，__coconutLog.last(20) 查看最近 20 条。
const LOG_BUFFER_MAX = 300
const LOG_LEVEL_PAD = { debug: 'DEBUG', info: 'INFO ', warn: 'WARN ', error: 'ERROR' }
const logBuffer = []

const logStamp = () => {
  const d = new Date()
  const p2 = (n) => (n < 10 ? '0' + n : '' + n)
  const p3 = (n) => (n < 10 ? '00' + n : n < 100 ? '0' + n : '' + n)
  return p2(d.getHours()) + ':' + p2(d.getMinutes()) + ':' + p2(d.getSeconds()) + '.' + p3(d.getMilliseconds())
}

const pushLog = (level, tag, msg) => {
  const line = '[椰子 ' + logStamp() + ' ' + LOG_LEVEL_PAD[level] + '][' + tag + '] ' + String(msg)
  logBuffer.push(line)
  if (logBuffer.length > LOG_BUFFER_MAX) logBuffer.shift()
  if (level === 'error') console.error(line)
  else if (level === 'warn') console.warn(line)
  else console.log(line)
}

const Logger = {
  debug: (tag, msg) => pushLog('debug', tag, msg),
  info: (tag, msg) => pushLog('info', tag, msg),
  warn: (tag, msg) => pushLog('warn', tag, msg),
  error: (tag, msg) => pushLog('error', tag, msg),
  dump: () => logBuffer.join('\n'),
  last: (n) => logBuffer.slice(-(Number(n) || 20)).join('\n'),
}

globalThis.__coconutLog = { dump: Logger.dump, last: Logger.last }

// ==================== 后端失败冷却 ====================
// 某后端失败后 10 分钟内自动跳过，避免每次播放都重复撞死接口；
// 若某次取链时该平台全部后端都在冷却中，则忽略冷却照常尝试。
const BACKEND_COOLDOWN_MS = 600000
const backendCooldown = new Map()

const cooldownKey = (source, name) => source + '/' + name

const markBackendFail = (source, name, reason) => {
  backendCooldown.set(cooldownKey(source, name), { at: Date.now(), reason: String(reason).slice(0, 120) })
}

const clearBackendCooldown = (source, name) => {
  backendCooldown.delete(cooldownKey(source, name))
}

const inBackendCooldown = (source, name) => {
  const hit = backendCooldown.get(cooldownKey(source, name))
  if (!hit) return false
  if (Date.now() - hit.at > BACKEND_COOLDOWN_MS) {
    backendCooldown.delete(cooldownKey(source, name))
    return false
  }
  return true
}

// ==================== 音质列表（网易云 / 酷我 / QQ / 酷狗；仅保留 1600k 及以上档位） ====================
// 去掉 128k / 320k 有损档，并按实返码率清理低于 1600kbps 的普通无损档：
// 网易云、酷狗普通无损（约 900~1000kbps）不再保留；QQ F000（晴天实测 1644kbps）与
// 酷我 2000kflac（实测约 1647kbps）达到 1600k 门槛，予以保留。
const HIGH_QUALITIES = ['flac24bit', 'hires', 'atmos', 'atmos_plus', 'master']
const MUSIC_QUALITY = {
  wy: HIGH_QUALITIES.slice(),
  kw: ['flac'].concat(HIGH_QUALITIES),
  tx: ['flac'].concat(HIGH_QUALITIES),
  kg: HIGH_QUALITIES.slice(),
}
const MUSIC_SOURCE = Object.keys(MUSIC_QUALITY)
const LOWEST_QUALITY = 'flac24bit'
const MIN_AUDIO_KBPS = 1600

// ==================== 各平台音质参数映射 ====================
const TX_FILE_CONFIG = {
  '128k': { s: 'M500', e: '.mp3' },
  '320k': { s: 'M800', e: '.mp3' },
  flac: { s: 'F000', e: '.flac' },
  flac24bit: { s: 'AI00', e: '.flac' },
  hires: { s: 'AI00', e: '.flac' },
  atmos: { s: 'AI00', e: '.flac' },
  atmos_plus: { s: 'AI00', e: '.flac' },
  master: { s: 'AI00', e: '.flac' },
}

const WY_LEVEL_CANDIDATES = {
  flac24bit: ['jymaster', 'hires'],
  hires: ['hires', 'jymaster'],
  master: ['jymaster', 'hires'],
  atmos: ['sky', 'jymaster', 'hires'],
  atmos_plus: ['sky', 'jymaster', 'hires'],
}

// 酷我最高标准无损为 2000kflac；4000kflac 实测对部分歌曲会降级返回 AAC 48k 或 mflac。
const KW_BR_MAP = { flac: '2000kflac', flac24bit: '2000kflac', hires: '2000kflac', atmos: '2000kflac', atmos_plus: '2000kflac', master: '2000kflac' }
const KW_APIZERO_Q_MAP = { flac: 'ff', flac24bit: 'ff', hires: 'ff', atmos: 'ff', atmos_plus: 'ff', master: 'ff' }

const KG_LEVEL_MAP = { '128k': 'standard', '320k': 'exhigh', flac: 'lossless', flac24bit: 'hires' }

const MG_TONE_FLAG_MAP = { '128k': 'PQ', '320k': 'HQ', flac: 'SQ', flac24bit: 'ZQ' }

const WY_FISH_BR_MAP = { '128k': 128, '320k': 320, flac: 740, flac24bit: 999, hires: 999, master: 999, atmos: 999, atmos_plus: 999 }

// ==================== LRU 缓存（15 分钟 / 300 条） ====================
// 网易等签名 URL 约 20 分钟过期，不能按 6 小时缓存，否则重播会拿到失效链接。
const CACHE_TTL_MS = 900000
const CACHE_MAX_SIZE = 300
const urlCache = new Map()

const getCachedUrl = (key) => {
  const entry = urlCache.get(key)
  if (!entry) return null
  if (Date.now() - entry.timestamp > CACHE_TTL_MS) {
    urlCache.delete(key)
    return null
  }
  urlCache.delete(key)
  urlCache.set(key, entry) // 刷新 LRU 顺序
  return entry.url
}

const setCachedUrl = (key, url) => {
  if (urlCache.has(key)) urlCache.delete(key)
  urlCache.set(key, { url, timestamp: Date.now() })
  if (urlCache.size > CACHE_MAX_SIZE) {
    const firstKey = urlCache.keys().next().value
    urlCache.delete(firstKey)
  }
}

const buildCacheKey = (source, songId, quality) => source + '_' + songId + '_' + quality

// ==================== URL 提取与过滤 ====================
const normalizeUrl = (url) => (typeof url === 'string' ? url.trim().replace(/\\u0026/g, '&') : '')

const getUrlHost = (url) => {
  const m = /^https?:\/\/([^/\s?#]+)/i.exec(String(url || ''))
  return m ? m[1].toLowerCase() : ''
}

// 通用字段提取：按候选路径依次取首个有效 URL
const extractUrl = (d, paths) => {
  if (!d) return ''
  for (const path of paths) {
    let cur = d
    let ok = true
    for (const seg of path) {
      if (cur && typeof cur === 'object' && seg in cur) cur = cur[seg]
      else { ok = false; break }
    }
    if (ok && typeof cur === 'string' && cur.startsWith('http')) return cur
  }
  return ''
}

const extractAnyPlayableUrl = (d) => extractUrl(d, [
  ['url'], ['play_url'], ['playUrl'], ['music_url'],
  ['data'], ['data', 'url'], ['data', 'play_url'], ['data', 'playUrl'], ['data', 'music_url'],
  ['data', 'data', 'url'], ['data', 'data', 'play_url'],
  ['result', 'url'], ['result', 'play_url'],
])

// 酷我部分后端会返回需要 Referer/Cookie 防盗链的地址，LX 播放器无法携带这些头，
// 这里不做绕过，只识别高风险链接并继续尝试其他后端。
const isKuwoHotlinkRiskUrl = (url) => {
  const u = normalizeUrl(url)
  const host = getUrlHost(u)
  if (!host) return true
  if (host === 'www.kuwo.cn' || host === 'kuwo.cn' || host === 'mobi.kuwo.cn' || host === 'nmobi.kuwo.cn' || host === 'antiserver.kuwo.cn') return true
  if (u.includes('/url?') || u.includes('/mobi.s') || u.includes('/anti.s')) return true
  // bitrate$1 为酷我试听片段标记（flac 请求被降级为 0.18MB aac 试听）；
  // 必须按完整参数精确匹配，不能用 includes('bitrate$1')，否则会误杀正常 128k（bitrate$128）。
  if (/bitrate\$(?:0|1)(?:&|$)/i.test(u)) return true
  if (/防盗链|盗链|forbidden|unauthorized/i.test(u)) return true
  return false
}

const isMiguInvalidUrl = (url) => {
  const u = normalizeUrl(url)
  if (!u) return true
  if (/防盗链|盗链|forbidden|unauthorized|无权限|会员|vip/i.test(u)) return true
  return false
}

// QQ 试听片段识别：RS01/RS02 前缀文件为 60 秒试听，不能冒充正曲返回给播放器
const isTxTrialUrl = (url) => {
  const u = normalizeUrl(url)
  if (!u) return false
  return /\/(RS\d{2})[0-9A-Za-z]+\.(?:mp3|flac|m4a|aac)/i.test(u)
}

const isPlayableUrl = (url, source = '') => {
  const u = normalizeUrl(url)
  if (!(u.startsWith('http://') || u.startsWith('https://'))) return false
  // MF 换源可能跨平台返回 QQ 文件，因此 RS 试听过滤不能只作用于 tx。
  if (isTxTrialUrl(u)) return false
  if (source === 'kw' && isKuwoHotlinkRiskUrl(u)) return false
  if (source === 'mg' && isMiguInvalidUrl(u)) return false
  return true
}

// ==================== 网易云官方 EAPI 加密 ====================
const aesEncrypt = (data, key, iv, mode) => {
  if (!version) mode = mode.split('-').pop()
  return utils.crypto.aesEncrypt(data, mode, key, iv)
}

const buf2hex = (buffer) => {
  if (version) return utils.buffer.bufToString(buffer, 'hex')
  return [...new Uint8Array(buffer)].map(x => x.toString(16).padStart(2, '0')).join('')
}

const wyEapi = (url, object) => {
  const eapiKey = 'e82ckenh8dichen8'
  const text = typeof object === 'object' ? JSON.stringify(object) : object
  const digest = md5('nobody' + url + 'use' + text + 'md5forencrypt')
  const data = url + '-36cd479b6b5-' + text + '-36cd479b6b5-' + digest
  return { params: buf2hex(aesEncrypt(data, eapiKey, '', 'aes-128-ecb')).toUpperCase() }
}

// ==================== gdstudio 通用（网易已验证可用） ====================
// 公开接口：GET https://music-api.gdstudio.xyz/api.php?types=url&source=netease&id=&br=
// 2026-11 实测 source 仅支持 netease；其余平台由其他后端兜底。
const gdstudioNetease = async (songmid, quality) => {
  const br = WY_FISH_BR_MAP[quality]
  if (!br) throw contentError('gdstudio 不支持的音质')
  const res = await httpFetch('https://music-api.gdstudio.xyz/api.php?types=url&source=netease&id=' + encodeURIComponent(songmid) + '&br=' + br, {
    method: 'GET', timeout: 5000,
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)', Accept: 'application/json' },
  })
  const data = res.body || {}
  const url = normalizeUrl(data.url)
  if (!/^https?:\/\//i.test(url)) throw contentError('gdstudio: 无数据')
  if (isLosslessQuality(quality)) {
    const gotBr = Number(data.br || 0)
    const minBr = LOSSLESS_MIN_KBPS[quality] || 500
    if (!audioUrlLooksFlac(url) || audioUrlLooksLossy(url)) throw contentError('gdstudio: 无损档返回非 FLAC')
    if (!gotBr || gotBr < minBr) throw contentError('gdstudio: 实返 ' + gotBr + 'kbps，未达 ' + quality)
  }
  return url
}

// ==================== HYWmusic 通用公益接口 ====================
// 春·雨水：内置卡密已失效（401 卡密不存在），改为 @hyw_key 用户填写；未填写直接快速失败。
const getHywUrl = async (source, songId, quality) => {
  if (!HYW_CARD_KEY) throw new Error('未配置 @hyw_key（HYW 卡密），已跳过')
  const res = await httpFetch(HYW_API_BASE + '/api/music/url?source=' + source + '&songId=' + encodeURIComponent(songId) + '&quality=' + encodeURIComponent(quality) + '&key=' + encodeURIComponent(HYW_CARD_KEY), {
    method: 'GET', timeout: 5000,
    headers: { 'User-Agent': 'Mozilla/5.0', Accept: 'application/json', 'X-Card-Key': HYW_CARD_KEY },
  })
  const d = res.body
  if (d && d.code === 200) {
    if (d.url) return d.url
    if (d.data && d.data.url) return d.data.url
  }
  throw new Error('HYWmusic: ' + ((d && (d.message || d.msg)) || '无数据'))
}

// ==================== MusicFree → LX 适配层 ====================
// 仅移植各插件 getMediaSource 的请求与字段转换，保持单文件 LX 脚本，不加载远程代码。
const contentError = (message) => {
  const error = new Error(message)
  error.noCooldown = true
  return error
}

// 全平台统一音质档位工具：无损及更高档不允许把 MP3/AAC 等有损文件返回给播放器。
const LOSSLESS_QUALITY_SET = new Set(['flac', 'flac24bit', 'hires', 'atmos', 'atmos_plus', 'master'])
const isLosslessQuality = (quality) => LOSSLESS_QUALITY_SET.has(quality)
const audioUrlLooksLossy = (url) => /\.(?:mp3|m4a|aac|ogg|wma)(?:$|[?#])/i.test(normalizeUrl(url))
const audioUrlLooksFlac = (url) => /\.flac(?:$|[?#])/i.test(normalizeUrl(url))
const audioUrlRank = { '128k': 1, '320k': 2, flac: 3, flac24bit: 4, hires: 5, master: 6, atmos: 6, atmos_plus: 6 }
const LOSSLESS_MIN_KBPS = { flac: MIN_AUDIO_KBPS, flac24bit: MIN_AUDIO_KBPS, hires: MIN_AUDIO_KBPS, master: MIN_AUDIO_KBPS, atmos: MIN_AUDIO_KBPS, atmos_plus: MIN_AUDIO_KBPS }
const probeFlacUrl = async (url) => {
  try {
    const res = await httpFetch(url, {
      method: 'GET', timeout: 3000,
      headers: { 'User-Agent': 'Mozilla/5.0', Range: 'bytes=0-3' },
    })
    if (!res || (res.statusCode !== 200 && res.statusCode !== 206)) return false
    if (typeof res.body === 'string') return res.body.slice(0, 4) === 'fLaC'
    return true
  } catch (e) {
    return false
  }
}

// Z 系列 QQ v0.4.1：补齐原插件的数字 songId → songmid/mediaMid 转换。
const QQ_META_CACHE = new Map()
const resolveQQMeta = async (songmid, musicInfo = {}) => {
  const input = String(songmid || '').replace(/^tx[_-]/i, '').trim()
  const nested = musicInfo.meta || {}
  const directMid = String(musicInfo.songmid || nested.songmid || (!/^\d+$/.test(input) ? input : '')).replace(/^tx[_-]/i, '').trim()
  const mediaMid = String(musicInfo.strMediaMid || musicInfo.mediaMid || musicInfo.mediaId || nested.strMediaMid || '').trim()
  if (directMid && !/^\d+$/.test(directMid)) return { songmid: directMid, mediaMid }

  const numericId = String(musicInfo.songId || musicInfo.id || nested.songId || nested.id || input).replace(/^tx[_-]/i, '').trim()
  if (!/^\d+$/.test(numericId)) throw contentError('QQ: 缺少有效的 songmid 或数字 songId')
  if (QQ_META_CACHE.has(numericId)) return QQ_META_CACHE.get(numericId)
  const title = String(musicInfo.name || musicInfo.title || '').trim()
  if (!title) throw contentError('QQ: 数字 songId 需要歌曲名称用于转换')

  const params = { path: 'search', key: title, pageNo: 1, pageSize: 10, t: 0 }
  const res = await httpFetch('https://ws.suol.cc/qq/qq_php.php?' + objToForm(params), {
    method: 'GET', timeout: 4500,
    headers: { 'User-Agent': 'Mozilla/5.0', Referer: 'https://y.qq.com/', Accept: 'application/json' },
  })
  const data = res.body && res.body.data
  const rows = data && (data.list || data.songlist || data.songList)
  if (!res.body || Number(res.body.result) !== 100 || !Array.isArray(rows) || !rows.length) {
    throw contentError('QQ: 数字 songId 转换无结果')
  }
  const matched = rows.find(row => String(row.songid || row.songId || '') === numericId) || rows[0]
  const result = {
    songmid: String(matched.songmid || matched.mid || ''),
    mediaMid: String(matched.strMediaMid || matched.media_mid || (matched.file && matched.file.media_mid) || ''),
  }
  if (!result.songmid) throw contentError('QQ: 搜索结果缺少 songmid')
  Logger.info('tx', '数字ID转换 ' + numericId + ' -> ' + result.songmid + (result.mediaMid ? ' / mediaMid 已获取' : ''))
  if (QQ_META_CACHE.size >= 200) QQ_META_CACHE.delete(QQ_META_CACHE.keys().next().value)
  QQ_META_CACHE.set(numericId, result)
  return result
}

const MF_Z_QQ_QUALITY = { '128k': '128', '320k': '320', flac: 'flac', flac24bit: 'flac', hires: 'flac', master: 'flac', atmos: 'flac', atmos_plus: 'flac' }
const mfZQQ = async (songmid, quality, musicInfo = {}) => {
  const type = MF_Z_QQ_QUALITY[quality]
  if (!type) throw contentError('Z·QQ: 不支持的音质')
  const meta = await resolveQQMeta(songmid, musicInfo)
  const params = { path: 'song/url', id: meta.songmid, type }
  if (meta.mediaMid && meta.mediaMid !== meta.songmid) params.mediaId = meta.mediaMid
  const res = await httpFetch('https://ws.suol.cc/qq/qq_php.php?' + objToForm(params), {
    method: 'GET', timeout: 4500,
    headers: { 'User-Agent': 'Mozilla/5.0', Referer: 'https://y.qq.com/', Accept: 'application/json' },
  })
  const d = res.body
  const url = d && (typeof d.data === 'string' ? d.data : d.data && d.data.url)
  if (d && Number(d.result) === 100 && url) return normalizeUrl(url).replace(/^http:\/\//, 'https://')
  throw contentError('Z·QQ: ' + ((d && (d.errMsg || d.message || d.msg)) || '无可用直链'))
}

// Thomas MF：最高档严格按 Master → Hi-Res → Lossless 尝试。
const MF_THOMAS_LEVELS = {
  flac: ['lossless'],
  flac24bit: ['jymaster', 'hires'],
  hires: ['jymaster', 'hires'],
  master: ['jymaster', 'hires'],
  atmos: ['jymaster', 'hires'],
  atmos_plus: ['jymaster', 'hires'],
}
const mfThomas = async (source, songId, quality) => {
  const id = String(songId || '').trim()
  const levels = MF_THOMAS_LEVELS[quality]
  if (!id) throw contentError('Thomas: 缺少歌曲 ID')
  if (!levels) throw contentError('Thomas: 不支持的音质')
  const endpoint = source === 'kw' ? 'kw.php' : source === 'wy' ? 'wy_song_kw.php' : 'kg_song_kw.php'
  let lastError = '无可用直链'
  for (const level of levels) {
    const query = objToForm({ id, type: 'json', level })
    const res = await httpFetch('https://musicapi.haitangw.net/music/' + endpoint + '?' + query, {
      method: 'GET', timeout: 4500,
      headers: { 'User-Agent': 'Mozilla/5.0', Accept: 'application/json' },
    })
    const d = res.body
    const url = d && d.data && (d.data.url || d.data.music_url)
    if (!d || Number(d.code) !== 200 || !url || url === 'None') {
      lastError = (d && (d.msg || d.message)) || lastError
      continue
    }
    // 上游会对不支持的 level 静默降级；M800/M500 等 MP3 不能冒充母带或无损。
    if (isLosslessQuality(quality) && /\/(?:M500|M800|C2000|C4000|C6000|O6000)/i.test(url)) {
      lastError = level + ' 仅返回有损音频'
      continue
    }
    return url
  }
  throw contentError('Thomas: ' + lastError)
}

// ==================== 回避聚合 · QQ 增强池 ====================
// 移植自「回避聚合 v0.0.1」的 QQ 专用路由，接在椰子自有 4 条路由之后顺序兜底。
// 移植时做了三处统一：接口地址去混淆、档位映射对齐椰子 8 档、结果统一过 hbWrap 校验。
const HB_LOSSLESS = new Set(['flac', 'flac24bit', 'hires', 'atmos', 'atmos_plus', 'master'])

// 统一收口：无协议头 / RS 试听 / 无损档拿到 MP3 一律视为内容错误，交给下一条路由。
const hbWrap = (name, fn) => async (songmid, quality, musicInfo = {}) => {
  const raw = await fn(songmid, quality, musicInfo || {})
  const url = normalizeUrl(raw)
  if (!/^https?:\/\//i.test(url)) throw contentError(name + ': 无有效链接')
  if (isTxTrialUrl(url)) throw contentError(name + ': 仅试听片段（RS）')
  if (HB_LOSSLESS.has(quality) && /\.(mp3|m4a|aac)(?:$|\?)/i.test(url)) throw contentError(name + ': 无损档仅返回有损音频')
  return url
}

// 需要 songmid 的路由统一先做一次数字 ID → songmid 转换（结果自带缓存）。
const hbQQMid = async (songmid, musicInfo = {}) => {
  const meta = await resolveQQMeta(songmid, musicInfo).catch(() => ({ songmid: String(songmid || ''), mediaMid: '' }))
  return { mid: meta.songmid || String(songmid || ''), mediaMid: meta.mediaMid || '' }
}

const hbGet = (url, headers = {}) => httpFetch(url, {
  method: 'GET', timeout: 5000,
  headers: Object.assign({ 'User-Agent': 'Mozilla/5.0', Accept: 'application/json' }, headers),
})

// ---------- 海棠网关（QQ lossless 真 FLAC，免 Cookie） ----------
// 2026-12-28 实测：vkeys/收集聚合/MF·Z 等 QQ 路由已失效，海棠网关 /v1/music/resolve-url
// 的 tx lossless 可直出 F000 完整 FLAC（《晴天》55,397,039 字节，Range 206 + fLaC）。
// 网关要求 HMAC-SHA256 请求签名与短期票据；票据过期前 60 秒自动刷新。
const HAITANG_GW = {
  appId: 'qingmusic-android',
  appVersion: '1.4.0',
  key: 'qm-gw-7c1f4e9a2b8d5360e1a7c4f9b2d8036c',
  base: 'https://musicserver.haitangw.cc/v1',
}
const htRotr = (x, n) => ((x >>> n) | (x << (32 - n))) >>> 0
const htUtf8 = (str) => {
  const bytes = []
  for (let i = 0; i < str.length; i++) {
    const c = str.charCodeAt(i)
    if (c < 0x80) bytes.push(c)
    else if (c < 0x800) {
      bytes.push(0xc0 | (c >> 6), 0x80 | (c & 63))
    } else if (c >= 0xd800 && c <= 0xdbff && i + 1 < str.length) {
      const d = str.charCodeAt(++i)
      if (d >= 0xdc00 && d <= 0xdfff) {
        const cp = 0x10000 + ((c - 0xd800) << 10) + (d - 0xdc00)
        bytes.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 63), 0x80 | ((cp >> 6) & 63), 0x80 | (cp & 63))
      } else {
        bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63))
        i--
      }
    } else {
      bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63))
    }
  }
  return bytes
}
const htSha256Bytes = (inputBytes) => {
  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ]
  const bytes = inputBytes.slice()
  const bitLen = bytes.length * 8
  bytes.push(0x80)
  while (bytes.length % 64 !== 56) bytes.push(0)
  bytes.push(0, 0, 0, 0, (bitLen >>> 24) & 255, (bitLen >>> 16) & 255, (bitLen >>> 8) & 255, bitLen & 255)
  let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a
  let h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19
  const w = new Array(64)
  for (let off = 0; off < bytes.length; off += 64) {
    for (let t = 0; t < 16; t++) {
      const i = off + t * 4
      w[t] = ((bytes[i] << 24) | (bytes[i + 1] << 16) | (bytes[i + 2] << 8) | bytes[i + 3]) >>> 0
    }
    for (let t = 16; t < 64; t++) {
      const s0 = htRotr(w[t - 15], 7) ^ htRotr(w[t - 15], 18) ^ (w[t - 15] >>> 3)
      const s1 = htRotr(w[t - 2], 17) ^ htRotr(w[t - 2], 19) ^ (w[t - 2] >>> 10)
      w[t] = (w[t - 16] + s0 + w[t - 7] + s1) >>> 0
    }
    let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7
    for (let t = 0; t < 64; t++) {
      const S1 = htRotr(e, 6) ^ htRotr(e, 11) ^ htRotr(e, 25)
      const ch = (e & f) ^ (~e & g)
      const t1 = (h + S1 + ch + K[t] + w[t]) >>> 0
      const S0 = htRotr(a, 2) ^ htRotr(a, 13) ^ htRotr(a, 22)
      const maj = (a & b) ^ (a & c) ^ (b & c)
      const t2 = (S0 + maj) >>> 0
      h = g; g = f; f = e; e = (d + t1) >>> 0
      d = c; c = b; b = a; a = (t1 + t2) >>> 0
    }
    h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0
    h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0; h6 = (h6 + g) >>> 0; h7 = (h7 + h) >>> 0
  }
  return [h0, h1, h2, h3, h4, h5, h6, h7].map((x) => x.toString(16).padStart(8, '0')).join('')
}
const htSha256Hex = (str) => htSha256Bytes(htUtf8(str))
const htHmacHex = (key, data) => {
  let keyBytes = htUtf8(key)
  if (keyBytes.length > 64) {
    const kh = htSha256Bytes(keyBytes)
    keyBytes = []
    for (let i = 0; i < kh.length; i += 2) keyBytes.push(parseInt(kh.substr(i, 2), 16))
  }
  const k = new Array(64).fill(0)
  for (let i = 0; i < keyBytes.length; i++) k[i] = keyBytes[i]
  const inner = []
  const outer = []
  for (let i = 0; i < 64; i++) {
    inner.push(k[i] ^ 0x36)
    outer.push(k[i] ^ 0x5c)
  }
  const innerHex = htSha256Bytes(inner.concat(htUtf8(data)))
  const innerBytes = []
  for (let i = 0; i < innerHex.length; i += 2) innerBytes.push(parseInt(innerHex.substr(i, 2), 16))
  return htSha256Bytes(outer.concat(innerBytes))
}
const htRandomHex = (len) => {
  const chars = '0123456789abcdef'
  let out = ''
  for (let i = 0; i < len; i++) out += chars.charAt(Math.floor(Math.random() * 16))
  return out
}
const htUrlPath = (u) => {
  let n = String(u)
  const i = n.indexOf('://')
  if (i !== -1) n = n.slice(i + 3)
  const s = n.indexOf('/')
  if (s === -1) return '/'
  let p = n.slice(s)
  const h = p.indexOf('#')
  if (h !== -1) p = p.slice(0, h)
  const q = p.indexOf('?')
  if (q !== -1) p = p.slice(0, q)
  return p || '/'
}
const htDeviceId = 'qingmusic-android-' + htRandomHex(32)
let htTicketCache = { ticket: '', expiresAt: 0 }
let htTicketPending = null
const htHeaders = (method, url, bodyStr) => {
  const ts = String(Date.now())
  const nonce = htRandomHex(32)
  const canonical = [
    HAITANG_GW.appId, ts, nonce, String(method || 'GET').toUpperCase(),
    htUrlPath(url), htSha256Hex(bodyStr == null ? '' : bodyStr),
  ].join('\n')
  return {
    'X-Request-Id': 'qm-' + Date.now().toString(36) + '-' + htRandomHex(10),
    'X-Qing-App-Id': HAITANG_GW.appId,
    'X-Qing-App-Version': HAITANG_GW.appVersion,
    'X-Qing-Device-Id': htDeviceId,
    'X-Qing-Ts': ts,
    'X-Qing-Nonce': nonce,
    'X-Qing-Sign': htHmacHex(HAITANG_GW.key, canonical),
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'User-Agent': 'lx-music-' + (env || 'desktop') + '/' + (version || '2.0.0'),
  }
}
const htWithTimeout = (promise, timeout, label) => new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error('海棠网关: ' + label + '超时')), timeout)
  Promise.resolve(promise).then((value) => {
    clearTimeout(timer)
    resolve(value)
  }, (error) => {
    clearTimeout(timer)
    reject(error)
  })
})
const htGetTicket = async () => {
  const now = Date.now()
  if (htTicketCache.ticket && now < htTicketCache.expiresAt) return htTicketCache.ticket
  if (htTicketPending) return htTicketPending
  htTicketPending = (async () => {
    const body = JSON.stringify({ deviceId: htDeviceId, appVersion: HAITANG_GW.appVersion, platform: 'android' })
    const url = HAITANG_GW.base + '/gateway/ticket'
    let lastError = null
    // 网关偶发单次连接挂起：每次 1.8s 超时、最多重试 1 次，避免把整个后端拖到硬超时冷却。
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const res = await htWithTimeout(httpFetch(url, {
          method: 'POST', timeout: 1800, headers: htHeaders('POST', url, body), body,
        }), 1800, '领取票据')
        const data = res.body
        if (data && data.ticket) {
          const ttl = Number(data.expiresAt) || 0
          const expiresAt = ttl > now ? ttl : now + 10 * 60 * 1000
          htTicketCache = { ticket: data.ticket, expiresAt: Math.max(expiresAt - 60000, now + 5000) }
          return htTicketCache.ticket
        }
        lastError = new Error('海棠网关: 领取票据失败 ' + ((data && (data.message || data.code)) || ('HTTP ' + res.statusCode)))
      } catch (e) {
        lastError = e
      }
    }
    throw lastError || new Error('海棠网关: 领取票据失败')
  })()
  try {
    return await htTicketPending
  } finally {
    htTicketPending = null
  }
}
const htResolve = async (source, rid, level) => {
  const url = HAITANG_GW.base + '/music/resolve-url'
  const body = JSON.stringify({ source, rid: String(rid), level })
  const ticket = await htGetTicket()
  let lastError = null
  // 解析接口偶发单次慢请求：每次 1.6s 超时、最多重试 1 次；重试重新签名避免复用旧 nonce。
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const headers = htHeaders('POST', url, body)
      headers.Authorization = 'Bearer ' + ticket
      const res = await htWithTimeout(httpFetch(url, { method: 'POST', timeout: 1600, headers, body }), 1600, '解析请求')
      return res.body
    } catch (e) {
      lastError = e
    }
  }
  throw lastError || new Error('海棠网关: 解析请求失败')
}
const hbHaitang = async (songmid, quality, musicInfo = {}) => {
  // 网关目前只对 tx 的 lossless 返回真 FLAC；hires 返回 404 的 RS 前缀、master/atmos 返回 m4a，
  // 因此该后端只承接 flac 档，绝不把普通无损冒充为母带/高解析，更高档由降级链回落接手。
  if (quality !== 'flac') throw contentError('海棠网关: 仅支持 flac 真无损，不冒充 ' + quality)
  const { mid } = await hbQQMid(songmid, musicInfo)
  if (!mid) throw contentError('海棠网关: 缺少 songmid')
  let res = await htResolve('tx', mid, 'lossless')
  if (res && Number(res.code) !== 0 && /ticket/i.test(String(res.message || res.reason || ''))) {
    htTicketCache = { ticket: '', expiresAt: 0 }
    res = await htResolve('tx', mid, 'lossless')
  }
  const data = res && res.data
  const url = data && data.url
  if (!res || Number(res.code) !== 0 || !url) {
    throw contentError('海棠网关: ' + ((res && (res.message || res.reason || res.code)) || '无数据'))
  }
  if (data.need_decrypt) throw contentError('海棠网关: 返回加密文件')
  if (!audioUrlLooksFlac(url)) throw contentError('海棠网关: 无损档返回非 FLAC')
  const clean = normalizeUrl(url).replace(/^http:\/\//, 'https://')
  if (!(await probeFlacUrl(clean))) throw contentError('海棠网关: 直链未通过真 FLAC 文件头校验')
  return clean
}

// ---------- 海棠网关 · 网易云无损（2026-12-29 实测直出真 FLAC） ----------
// 复用同一海棠网关票据：source=wy，lossless=普通无损 FLAC、hires=高解析 FLAC、
// jymaster=24bit 母带 FLAC、sky=沉浸声 FLAC（atmos 本身返回有损，故统一走 sky）。
// 任一档位先过文件头校验，拒绝有损/加密内容；高阶按 24bit/高解析优先逐级回落，不冒充。
const HT_WY_LEVELS = {
  flac24bit: ['jymaster', 'hires'],
  hires: ['hires', 'jymaster'],
  master: ['jymaster', 'hires'],
  atmos: ['sky', 'jymaster', 'hires'],
  atmos_plus: ['sky', 'jymaster', 'hires'],
}
const hbHaitangWy = async (songmid, quality, musicInfo = {}) => {
  const levels = HT_WY_LEVELS[quality]
  if (!levels) throw contentError('海棠网易: 不支持的音质')
  const id = String(songmid || musicInfo.hash || '').trim()
  if (!id) throw contentError('海棠网易: 缺少歌曲 ID')
  let lastError = '无数据'
  for (const level of levels) {
    try {
      let res = await htResolve('wy', id, level)
      if (res && Number(res.code) !== 0 && /ticket/i.test(String(res.message || res.reason || ''))) {
        htTicketCache = { ticket: '', expiresAt: 0 }
        res = await htResolve('wy', id, level)
      }
      const data = res && res.data
      const url = data && data.url
      if (!res || Number(res.code) !== 0 || !url) {
        lastError = (res && (res.message || res.reason || res.code)) || (level + ' 无数据')
        continue
      }
      if (data.need_decrypt) {
        lastError = level + ' 返回加密文件'
        continue
      }
      const clean = normalizeUrl(url).replace(/^http:\/\//, 'https://')
      if (audioUrlLooksLossy(clean)) {
        lastError = level + ' 返回有损格式'
        continue
      }
      if (!(await probeFlacUrl(clean))) {
        lastError = level + ' 未通过真 FLAC 文件头校验'
        continue
      }
      return clean
    } catch (e) {
      lastError = (e && e.message) || '网络错误'
    }
  }
  throw contentError('海棠网易: ' + lastError)
}

// ---------- vkeys 母带直连（旧版 song/link 接口，实测可拿到真无损/母带） ----------
// 实测《晴天》等多首：128k→M500、320k→M800、flac→F000、flac24bit→AI00(5.5Mbps)、
// hires→Q0000(925kbps)、atmos→Q0010(2.3Mbps)、master→AI00。免 Cookie，返回 https 206 + fLaC。
const HB_VKEYS_LINK_Q = { '128k': 6, '320k': 8, flac: 10, flac24bit: 14, hires: 13, atmos: 16, atmos_plus: 16, master: 14 }
const HB_VKEYS_MIN_KBPS = { flac: MIN_AUDIO_KBPS, flac24bit: MIN_AUDIO_KBPS, hires: MIN_AUDIO_KBPS, atmos: MIN_AUDIO_KBPS, atmos_plus: MIN_AUDIO_KBPS, master: MIN_AUDIO_KBPS }
const hbVkeysLink = async (songmid, quality, musicInfo = {}) => {
  const { mid } = await hbQQMid(songmid, musicInfo)
  const q = HB_VKEYS_LINK_Q[quality]
  if (!q || !mid) throw contentError('vkeys母带: 不支持的音质或缺少 mid')
  const res = await hbGet('https://api.vkeys.cn/music/tencent/song/link?mid=' + encodeURIComponent(mid) + '&quality=' + q)
  const d = res.body
  const data = d && d.data
  const url = data && data.url
  if (!url) throw contentError('vkeys母带: ' + ((d && d.message) || '无数据'))
  const kbps = Number(String(data.kbps || '0').replace(/[^\d.]/g, '')) || 0
  const min = HB_VKEYS_MIN_KBPS[quality] || 0
  if (kbps && kbps < min) throw contentError('vkeys母带: 实返 ' + data.kbps + '，未达该档')
  if (HB_LOSSLESS.has(quality) && !/\.flac(?:$|\?)/i.test(String(url))) throw contentError('vkeys母带: 无损档返回非 FLAC')
  return String(url).replace(/^http:\/\//, 'https://')
}

// ---------- QQ越权（3 重策略，匿名 vkey） ----------
const HB_EXPLOIT_PREFIX = {
  '128k': 'M500', '320k': 'M800', flac: 'F000',
  flac24bit: 'AI00', hires: 'AI00', atmos: 'AI00', atmos_plus: 'AI00', master: 'AI00',
}
const hbTxExploit = async (songmid, quality, musicInfo = {}) => {
  const { mid, mediaMid } = await hbQQMid(songmid, musicInfo)
  if (!mid) throw contentError('QQ越权: 缺少 songmid')
  const prefix = HB_EXPLOIT_PREFIX[quality] || 'M800'
  const ext = prefix === 'F000' || prefix === 'AI00' ? 'flac' : 'mp3'
  const fileMid = mediaMid || mid
  const filename = prefix + fileMid + '.' + ext
  const key = '1984LZXvCR'
  const uin = '1234567890'
  const pvid = String(Math.floor(Math.random() * 10000000000))
  const cookie = `qm_keyst=${key}; uin=o${uin}; pgv_pvid=${pvid}; qqmusic_key=${key}; qqmusic_uin=o${uin}; psrf_qqaccess_token=${key}; ts_uid=${pvid}; psi=${pvid}`
  const sipBase = 'https://dl.stream.qqmusic.qq.com/'
  const pickHot = (d) => {
    const u = d && d.hot && d.hot.data && d.hot.data.urls && d.hot.data.urls[0] && d.hot.data.urls[0].purl
    return u ? sipBase + u : ''
  }
  const hotBody = (withEkey) => ({
    comm: { ct: 19, cv: 0, guid: pvid, tmeAppID: 'qqmusic', qq: uin },
    hot: { method: 'CgiGetHotVkey', module: 'music.vkey.GetEVkey', param: { filename: [filename], songmid: [mid] } },
    ...(withEkey ? { ekey: { method: 'GetEkey', module: 'music.vkey.GetEVkey', param: { finfo: [{ filename, mid: fileMid || '0' }] } } } : {}),
  })
  const hotPost = async (ua, withEkey) => {
    const res = await httpFetch('https://u.y.qq.com/cgi-bin/musicu.fcg', {
      method: 'POST', timeout: 5000,
      headers: { 'Content-Type': 'application/json', Referer: 'https://y.qq.com/', 'User-Agent': ua, Cookie: cookie },
      body: JSON.stringify(hotBody(withEkey)),
    })
    return pickHot(res.body)
  }
  try {
    const url = await hotPost('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36', true)
    if (url) return url
  } catch (e) { /* 落到 vkey 变体 */ }

  const variants = [
    `${prefix}${mid}${mid}.${ext}`,
    `${prefix}${mid}.${ext}`,
  ]
  for (const name of variants) {
    const param = { filename: [name], songmid: [mid], songtype: [0], uin, loginflag: 1, platform: '23', firstlogin: 1, newver: 1, nohash: 0, cms: 0 }
    const data = JSON.stringify({
      comm: { uin: parseInt(uin, 10), format: 'json', ct: 23, cv: 0, qq: uin },
      req_0: { module: 'vkey.GetVkeyServer', method: 'CgiGetVkey', param },
    })
    try {
      const res = await hbGet('https://u.y.qq.com/cgi-bin/musicu.fcg?format=json&data=' + encodeURIComponent(data), { Referer: 'https://y.qq.com/', Cookie: cookie })
      const d = res.body
      if (d && Number(d.code) === 0 && d.req_0 && d.req_0.data && d.req_0.data.midurlinfo && d.req_0.data.midurlinfo[0] && d.req_0.data.midurlinfo[0].purl) {
        const sip = (d.req_0.data.sip && d.req_0.data.sip[0]) || sipBase
        return sip + d.req_0.data.midurlinfo[0].purl
      }
    } catch (e) { /* 下一个变体 */ }
  }
  try {
    const url = await hotPost('Mozilla/5.0 QQMusic/2201', false)
    if (url) return url
  } catch (e) { /* 忽略 */ }
  throw contentError('QQ越权: 全部策略失败')
}

// ---------- ygking ----------
const HB_YGKING_Q = { '128k': '128', '320k': '320', flac: 'flac', flac24bit: 'hires', hires: 'hires', atmos: 'master', atmos_plus: 'master', master: 'master' }
const hbYgking = async (songmid, quality, musicInfo = {}) => {
  const { mid } = await hbQQMid(songmid, musicInfo)
  const q = HB_YGKING_Q[quality] || '320'
  const res = await hbGet('https://api.ygking.cn/api/song/url?mid=' + encodeURIComponent(mid) + '&quality=' + q)
  const d = res.body
  const url = d && d.data && (d.data[mid] || d.data[0])
  if (url) return url
  throw contentError('ygking: ' + ((d && (d.msg || d.message)) || '无数据'))
}

// ---------- 星海主 / 备（LX 接口，按 songmid + 音质） ----------
const HB_XINGHAI_Q = { '128k': '128k', '320k': '320k', flac: 'flac', flac24bit: 'flac', hires: 'flac', atmos: 'flac', atmos_plus: 'flac', master: 'flac' }
const hbXinghai = async (host, songmid, quality, musicInfo = {}) => {
  const { mid } = await hbQQMid(songmid, musicInfo)
  const q = HB_XINGHAI_Q[quality] || '320k'
  const name = String(musicInfo.name || musicInfo.songName || musicInfo.title || '')
  const singer = String(musicInfo.singer || '')
  const keyword = (name + (name && singer ? ' ' + singer : '')).trim()
  const res = await hbGet(host + '?source=qq&name=' + encodeURIComponent(keyword) + '&songmid=' + encodeURIComponent(mid) + '&quality=' + q)
  const d = res.body
  if (d && Number(d.code) === 200 && d.url) return d.url
  throw contentError('星海: ' + ((d && (d.msg || d.message)) || '无数据'))
}

// ---------- 溯音 ----------
const HB_SUOYIN_BR = { '128k': '7', '320k': '5', flac: '4', flac24bit: '1', hires: '1', atmos: '1', atmos_plus: '1', master: '1' }
const hbSuoyin = async (songmid, quality, musicInfo = {}) => {
  const { mid } = await hbQQMid(songmid, musicInfo)
  const br = HB_SUOYIN_BR[quality] || '7'
  const res = await hbGet('https://oiapi.net/api/QQ_Music?key=oiapi-ef6133b7-ac2f-dc7d-878c-d3e207a82575&type=json&br=' + br + '&n=1&mid=' + encodeURIComponent(mid))
  const d = res.body
  const url = extractUrl(d, [['data', 'music'], ['data', 'url'], ['url'], ['data', 'play_url']])
  if (url) return url
  throw contentError('溯音: 无数据')
}

// ---------- HelloWorld（按歌名检索） ----------
const HB_HELLO_TYPE = { '128k': '0', '320k': '1', flac: '4', flac24bit: '5', hires: '5', atmos: '5', atmos_plus: '5', master: '5' }
const hbHelloWorld = async (songmid, quality, musicInfo = {}) => {
  const keyword = String(musicInfo.name || musicInfo.songName || musicInfo.title || '').trim()
  if (!keyword) throw contentError('HelloWorld: 缺少歌曲名')
  const type = HB_HELLO_TYPE[quality] || '1'
  const res = await hbGet('https://a.a.cab/qq.music?msg=' + encodeURIComponent(keyword) + '&n=1&type=' + type)
  const d = res.body
  const url = extractUrl(d, [['data', 'music'], ['playUrl'], ['url'], ['data', 'url']])
  if (url) return url
  throw contentError('HelloWorld: 无有效链接')
}

// ---------- xcvts（双 key 轮询） ----------
const HB_XCVTS_KEYS = ['78993344b9bf1105655599009cdba3d2', 'ce778eb0d1858edfb4b2071a115f1edf']
const HB_XCVTS_Q = { '128k': 'standard', '320k': 'exhigh', flac: 'lossless', flac24bit: 'hires', hires: 'hires', atmos: 'hires', atmos_plus: 'hires', master: 'hires' }
const hbXcvts = async (songmid, quality, musicInfo = {}) => {
  const { mid } = await hbQQMid(songmid, musicInfo)
  const type = HB_XCVTS_Q[quality] || 'standard'
  const errors = []
  for (const key of HB_XCVTS_KEYS) {
    try {
      const res = await hbGet('https://api.xcvts.cn/api/music/qq?apiKey=' + key + '&mid=' + encodeURIComponent(mid) + '&type=' + type)
      const url = extractUrl(res.body, [['data', 'music'], ['data', 'url'], ['url']])
      if (url) return url
    } catch (e) { errors.push(e.message) }
  }
  throw contentError('xcvts: ' + (errors.join(' | ') || '无数据'))
}

// ---------- 317ak ----------
const HB_317AK_BR = { '128k': '5', '320k': '6', flac: '8', flac24bit: '7', hires: '9', atmos: '10', atmos_plus: '10', master: '10' }
const hb317ak = async (songmid, quality, musicInfo = {}) => {
  const { mid } = await hbQQMid(songmid, musicInfo)
  const br = HB_317AK_BR[quality] || '5'
  const res = await hbGet('https://api.317ak.cn/api/yinyue/qqyinyue?ckey=ZK76QJCIH5PPICJOOXUH&i=' + encodeURIComponent(mid) + '&br=' + br + '&type=json&lrc=1')
  const url = extractUrl(res.body, [['url'], ['data', 'url']])
  if (url) return url
  throw contentError('317ak: 无数据')
}

// ---------- 玉宁熙 ----------
const HB_YUNINGXI_Q = { '128k': '标准', '320k': 'HQ', flac: 'SQ', flac24bit: '母带', hires: '母带', atmos: '母带', atmos_plus: '母带', master: '母带' }
const hbYuningxi = async (songmid, quality, musicInfo = {}) => {
  const { mid } = await hbQQMid(songmid, musicInfo)
  const q = HB_YUNINGXI_Q[quality] || '标准'
  const res = await hbGet('https://api-v2.yuafeng.cn/API/qqmusic.php?type=' + encodeURIComponent(q) + '&mid=' + encodeURIComponent(mid) + '&apikey=3ff23523e47465224a3f48579acf41f241540ce04b6cc0b94164f37a5b6299d5')
  const d = res.body
  const url = d && d.data && d.data.music
  if (url) return url
  throw contentError('玉宁熙: 无数据')
}

// ---------- 收集聚合 ----------
const hbShouji = async (songmid, quality, musicInfo = {}) => {
  const { mid } = await hbQQMid(songmid, musicInfo)
  const res = await hbGet('https://cyapi.top/API/qq_music.php?apikey=1ffdf5733f5d538760e63d7e46ba17438d9f7b9dfc18c51be1109386fd74c3a1&type=json&mid=' + encodeURIComponent(mid))
  const d = res.body
  if (d && (d.url || d.data)) return typeof d.data === 'string' ? d.data : d.url
  throw contentError('收集聚合: 无数据')
}

// ---------- lxmusic88（v4 / v3 两代） ----------
const hbLxmusic88 = async (songmid, quality, musicInfo = {}) => {
  const { mid } = await hbQQMid(songmid, musicInfo)
  for (const ver of ['lxmusicv4', 'lxmusicv3']) {
    try {
      const res = await hbGet('https://88.lxmusic.xn--fiqs8s/' + ver + '/url/tx/' + encodeURIComponent(mid) + '/' + quality, { 'x-request-key': 'lxmusic' })
      const d = res.body
      const url = (d && typeof d.data === 'string' && d.data) || (d && d.url) || ''
      if (/^https?:\/\//i.test(url)) return url
    } catch (e) { /* 下一版本 */ }
  }
  throw contentError('lxmusic88: 无数据')
}

// ---------- Huibq ----------
const hbHuibq = async (songmid, quality, musicInfo = {}) => {
  const { mid } = await hbQQMid(songmid, musicInfo)
  const res = await hbGet('https://lxmusicapi.onrender.com/url/tx/' + encodeURIComponent(mid) + '/' + quality, { 'X-Request-Key': 'share-v3' })
  const d = res.body
  if (d && Number(d.code) === 0) {
    if (d.url) return d.url
    if (d.data && d.data.url) return d.data.url
  }
  throw contentError('Huibq: 无数据')
}

// ---------- 聚合 API ----------
const hbJuhe = async (songmid, quality, musicInfo = {}) => {
  const { mid } = await hbQQMid(songmid, musicInfo)
  const res = await httpFetch('https://api.music.lerd.dpdns.org/tx', {
    method: 'POST', timeout: 5000,
    headers: { 'Content-Type': 'application/json', 'User-Agent': 'Mozilla/5.0' },
    body: JSON.stringify({ musicInfo: { songmid: mid }, type: quality }),
  })
  const d = res.body
  if (d && Number(d.code) === 200 && d.data && d.data.url) return d.data.url
  throw contentError('聚合API: ' + ((d && d.msg) || '无数据'))
}

// ---------- 妖狐 ----------
const hbYaohu = async (songmid, quality, musicInfo = {}) => {
  const { mid } = await hbQQMid(songmid, musicInfo)
  const res = await hbGet('https://api.yaohud.cn/api/music/qq_plus?id=' + encodeURIComponent(mid) + '&level=' + quality)
  const url = extractUrl(res.body, [['url'], ['data', 'url']])
  if (url) return url
  throw contentError('妖狐: 无数据')
}

// ---------- 柳云（远端卡密） ----------
const HB_LIUYUN_Q = { '128k': '128k', '320k': '320k', flac: 'flac', flac24bit: 'master', hires: 'atmos', atmos: 'atmos', atmos_plus: 'atmos', master: 'master' }
const hbLiuyun = async (songmid, quality, musicInfo = {}) => {
  const { mid } = await hbQQMid(songmid, musicInfo)
  let card = ''
  try {
    const cardRes = await httpFetch('https://github.com/CharlesPikachu/musicdl/releases/download/keys/baimusic.txt', { method: 'GET', timeout: 5000 })
    card = String(cardRes.body || '').trim()
  } catch (e) { /* 无卡密也可尝试 */ }
  const q = HB_LIUYUN_Q[quality] || '128k'
  const res = await hbGet('https://api.liuyunidc.cn/baimusic/musicurl.php?source=tx&musicId=' + encodeURIComponent(mid) + '&quality=' + q + (card ? '&card=' + encodeURIComponent(card) : ''))
  const url = extractUrl(res.body, [['url'], ['data', 'url']])
  if (url) return url
  throw contentError('柳云: 无数据')
}

// ---------- FFAPI（页面反解） ----------
const hbFFAPI = async (songmid, quality, musicInfo = {}) => {
  const { mid } = await hbQQMid(songmid, musicInfo)
  const res = await hbGet('https://ffapi.cn/int/v2/songurl?url=' + encodeURIComponent('https://y.qq.com/n/ryqq/songDetail/' + mid))
  const d = res.body
  const url = (typeof d === 'string' && /^https?:\/\//i.test(d) ? d : '') || extractUrl(d, [
    ['url'], ['data'], ['data', 'url'], ['data', 'play_url'], ['data', 'vipmusic', 'url'], ['data', 0, 'url'],
  ])
  if (url) return url
  throw contentError('FFAPI: 无数据')
}

// ==================== QQ 音乐后端池 ====================
// vkeys 已实测可返回付费歌曲的 HQ/SQ/臻品全景声，前置以减少 VIP 在空链路上的等待。
// 最高档使用 14（臻品全景声），16 是 AI 人声消音，绝不能作为高音质使用。
const VKEYS_QUALITY = { '128k': '6', '320k': '8', flac: '11', flac24bit: '14', hires: '14', master: '14', atmos: '14', atmos_plus: '14' }
const getTxLoginInfo = () => {
  if (!HAS_TX_COOKIE) return { uin: '0', loginType: 0 }
  const readCookie = (name) => {
    const match = new RegExp('(?:^|;\\s*)' + name + '=([^;]*)').exec(TX_COOKIE)
    return match ? decodeURIComponent(match[1]) : ''
  }
  const rawUin = readCookie('uin') || readCookie('p_uin') || readCookie('wxuin')
  const uin = rawUin.replace(/\D/g, '') || '0'
  const loginType = !readCookie('uin') && !readCookie('p_uin') && readCookie('wxuin') ? 2 : 1
  return { uin, loginType }
}
const vkeysQQ = async (songmid, quality, musicInfo = {}) => {
  const q = VKEYS_QUALITY[quality]
  if (!q) throw contentError('vkeys: 不支持的音质')
  const meta = await resolveQQMeta(songmid, musicInfo)
  const params = { mid: meta.songmid, quality: q }
  if (meta.mediaMid) params.mediaMid = meta.mediaMid
  const query = objToForm(params)
  const res = await httpFetch('https://api.vkeys.cn/v2/music/tencent/geturl?' + query, {
    method: 'GET', timeout: 5000, headers: { 'User-Agent': 'Mozilla/5.0', Accept: 'application/json' },
  })
  const d = res.body
  if (d && d.code === 200 && d.data && d.data.url) {
    if (d.data.quality && /消音|伴奏/.test(d.data.quality)) throw contentError('vkeys: 非原曲高音质')
    if (isTxTrialUrl(d.data.url)) throw contentError('vkeys: 仅试听片段（RS）')
    if (isLosslessQuality(quality)) {
      if (audioUrlLooksLossy(d.data.url)) throw contentError('vkeys: 无损档返回有损直链')
      const kbps = Number(String(d.data.kbps || '').replace(/[^\d.]/g, '')) || 0
      const minKbps = LOSSLESS_MIN_KBPS[quality] || 500
      if (kbps && kbps < minKbps) throw contentError('vkeys: 实返 ' + kbps + 'kbps，未达 ' + quality)
    }
    return normalizeUrl(d.data.url).replace(/^http:\/\//, 'https://')
  }
  throw contentError('vkeys: ' + ((d && d.message) || '无数据'))
}
const txWrap = (name, fn) => async (songmid, quality, musicInfo = {}) => {
  const url = normalizeUrl(await fn(songmid, quality, musicInfo || {}))
  if (!/^https?:\/\//i.test(url)) throw contentError(name + ': 无有效链接')
  if (isTxTrialUrl(url) || audioUrlLooksLossy(url) && isLosslessQuality(quality)) {
    throw contentError(name + ': 无损档返回有损/试听直链')
  }
  return url
}
const TX_BACKENDS = [
  // 首选：海棠网关 tx lossless，2026-12-28 实测直出 F000 完整真 FLAC（Range 206 + fLaC）。
  // 该路由只承接 flac 档，更高档位不冒充，由原有降级链最终回落到 flac。
  { name: '迴·海棠无损', fetch: hbHaitang },
  // 高阶后备：配置 @tx_cookie 后可按账号权限取真母带/高解析；未配置时快速返回无数据。
  {
    name: 'QQ官方vkey',
    fetch: async (songmid, quality, musicInfo = {}) => {
      const fileInfo = TX_FILE_CONFIG[quality]
      if (!fileInfo) throw contentError('QQ官方vkey: 不支持的音质')
      // 文件名使用 strMediaMid，songmid 只作为查询参数；登录时 uin 必须与 Cookie 一致。
      const meta = await resolveQQMeta(songmid, musicInfo)
      const mediaMid = meta.mediaMid || meta.songmid
      const file = fileInfo.s + mediaMid + fileInfo.e
      const loginInfo = getTxLoginInfo()
      const reqData = {
        req_0: {
          module: 'vkey.GetVkeyServer', method: 'CgiGetVkey',
          param: {
            filename: [file], guid: randomGuid(), songmid: [meta.songmid], songtype: [0],
            uin: loginInfo.uin, loginflag: HAS_TX_COOKIE ? 1 : 0, loginType: loginInfo.loginType, platform: '20',
          },
        },
        loginUin: loginInfo.uin,
        comm: { uin: loginInfo.uin, format: 'json', ct: 24, cv: 0 },
      }
      const headers = { 'Content-Type': 'application/json', 'User-Agent': 'Mozilla/5.0', Referer: 'https://y.qq.com/' }
      if (HAS_TX_COOKIE) headers.Cookie = TX_COOKIE
      const res = await httpFetch('https://u.y.qq.com/cgi-bin/musicu.fcg', { method: 'POST', timeout: 5000, headers, body: JSON.stringify(reqData) })
      const d = res.body
      if (d && d.req_0 && d.req_0.data && d.req_0.data.midurlinfo && d.req_0.data.midurlinfo[0] && d.req_0.data.midurlinfo[0].purl) {
        const sip = (d.req_0.data.sip && d.req_0.data.sip.length) ? d.req_0.data.sip : ['https://dl.stream.qqmusic.qq.com/']
        const full = sip[Math.floor(Math.random() * sip.length)] + d.req_0.data.midurlinfo[0].purl
        if (isTxTrialUrl(full)) throw contentError('QQ官方vkey: 仅试听片段（RS），配置 @tx_cookie 可按账号权限获取')
        return normalizeUrl(full).replace(/^http:\/\//, 'https://')
      }
      throw contentError('QQ官方vkey: 无数据')
    },
  },
  // 高阶后备：配置 @hyw_key 后启用；未配置时快速失败。
  {
    name: 'HYWmusic',
    fetch: async (songmid, quality) => getHywUrl('tx', songmid, quality),
  },
  // 已实测失效并移出池：vkeys 主/备（503 超时）、MF·Z（ws.suol.cc DNS 失败）、
  // 收集聚合（cyapi.top 503 且仅返回 m4a），避免死路由耗尽 7 秒取链预算。
].map(b => ({ name: b.name, fetch: txWrap(b.name, b.fetch) }))

// ==================== 网易云后端池 ====================
const WY_LEVEL_RANK = { standard: 0, higher: 1, exhigh: 2, lossless: 3, hires: 4, jyeffect: 4, sky: 5, jymaster: 5 }
const WY_MIN_LEVEL_RANK = { flac: 4, flac24bit: 4, hires: 4, master: 5, atmos: 5, atmos_plus: 5 }
const wyCheckSongQuality = (name, quality, song, url) => {
  if (!isLosslessQuality(quality)) return
  const u = normalizeUrl(url)
  if (!/^https?:\/\//i.test(u)) throw contentError(name + ': 无有效链接')
  if (audioUrlLooksLossy(u)) throw contentError(name + ': 实返有损格式，未达 ' + quality)
  const fmt = String((song && (song.type || song.encodeType)) || '').toLowerCase()
  if (fmt && fmt !== 'flac') throw contentError(name + ': 实返 ' + fmt + '，未达 ' + quality)
  const lv = String((song && song.level) || '').toLowerCase()
  const gotRank = WY_LEVEL_RANK[lv]
  const wantRank = WY_MIN_LEVEL_RANK[quality] || 3
  if (typeof gotRank === 'number' && gotRank < wantRank) {
    throw contentError(name + ': 实返 ' + lv + '/' + (fmt || '未知格式') + '，未达 ' + quality)
  }
  const kbps = Number(song && song.br || 0) / 1000
  const minKbps = LOSSLESS_MIN_KBPS[quality] || 500
  if (kbps && kbps < minKbps) throw contentError(name + ': 实返 ' + Math.round(kbps) + 'kbps，未达 ' + quality)
  if (!fmt && !/\.flac(?:$|[?#])/i.test(u)) throw contentError(name + ': 无损档返回非 FLAC 直链')
}
const wyWrap = (name, fn) => async (songmid, quality, musicInfo = {}) => {
  const url = normalizeUrl(await fn(songmid, quality, musicInfo || {}))
  if (!/^https?:\/\//i.test(url)) throw contentError(name + ': 无有效链接')
  if (isLosslessQuality(quality) && audioUrlLooksLossy(url)) throw contentError(name + ': 无损档返回有损直链')
  return url
}

const WY_BACKENDS_RAW = [
  // 首选：海棠网关 source=wy 直出真无损/高解析/24bit 母带 FLAC（2026-12-29 实测
  // 《起风了》《平凡之路》lossless/hires/jymaster/sky 均 206 + fLaC）。
  {
    name: '迴·海棠网易无损',
    fetch: (songmid, quality, musicInfo = {}) => hbHaitangWy(songmid, quality, musicInfo),
  },
  // 后备：星海自建后端（2026-12-29 令牌端点 503，仍保留等待恢复）。
  {
    name: '迴·星海网易母带',
    fetch: (songmid, quality, musicInfo = {}) => hbXinghaiWy(songmid, quality, musicInfo),
  },
  {
    name: '网易云官方',
    fetch: async (songmid, quality) => {
      const levels = WY_LEVEL_CANDIDATES[quality] || ['standard']
      const eapiUrl = '/api/song/enhance/player/url/v1'
      let cookieValue = 'os=pc; appver=; osver=; deviceId=pyncm!'
      if (HAS_WY_COOKIE) cookieValue = WY_COOKIE + '; ' + cookieValue
      let lastError = '无数据'
      for (const level of levels) {
        const payload = { ids: [Number(songmid)], level, encodeType: 'flac', immerseType: 'c51' }
        const encrypted = wyEapi(eapiUrl, payload)
        const res = await httpFetch('https://interface3.music.163.com/eapi/song/enhance/player/url/v1', {
          method: 'POST', timeout: 5000,
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Safari/537.36 Chrome/91.0.4472.164 NeteaseMusicDesktop/2.10.2.200154',
            Referer: 'https://music.163.com/',
            Cookie: cookieValue,
          },
          body: 'params=' + encrypted.params,
        })
        const d = res.body
        const song = d && d.data && d.data[0]
        if (song && song.url && !song.freeTrialInfo) {
          try {
            wyCheckSongQuality('网易云官方', quality, song, song.url)
            return normalizeUrl(song.url).replace(/^http:\/\//, 'https://')
          } catch (e) {
            lastError = e.message
            continue
          }
        }
        lastError = song && song.freeTrialInfo ? 'VIP歌曲仅试听（配置 @wy_cookie 后按账号权限获取）' : level + ' 无数据'
      }
      throw contentError('网易云官方: ' + lastError)
    },
  },
  // 已实测失效并移出网易池：MF·Thomas 网易（404）、gdstudio网易（521）、ikun网易云（403），
  // 以及持续 503/超时的残像WY，避免死路由耗尽 7 秒取链预算。
  {
    name: 'HYWmusic',
    fetch: async (songmid, quality) => getHywUrl('wy', songmid, quality),
  },
]
const WY_BACKENDS = WY_BACKENDS_RAW.map(b => ({
  name: b.name,
  fetch: wyWrap(b.name, b.fetch),
}))

// ==================== 酷我后端池 ====================
// 排序策略（春·惊蛰）：实测支持 320k/FLAC 的 MF·Thomas 前置，手机版/官方/ikun
// 随后，需 API/Token 的极数/云萌阁/HYW 放最后；已下线接口不进入兜底链。
const getKwKeyword = (musicInfo = {}, songmid = '') => {
  const name = musicInfo.name || musicInfo.songName || musicInfo.title || ''
  const singer = musicInfo.singer || musicInfo.artist || musicInfo.author || ''
  return ((name + ' ' + singer).trim()) || String(songmid || '')
}

const getKwRid = (musicInfo = {}, songmid = '') => {
  const rid = musicInfo.rid || musicInfo.musicrid || musicInfo.songmid || musicInfo.id || musicInfo.hash || songmid || ''
  return String(rid).replace(/^MUSIC_/, '').trim()
}

// 酷我统一音质闸门：无损/高音质档不能把 MP3/AAC 等有损链接当高音质返回。
const KW_LOSSLESS_QUALITIES = new Set(['flac', 'flac24bit', 'hires', 'atmos', 'atmos_plus', 'master'])
const kwUrlDowngradeReason = (url, quality) => {
  const u = normalizeUrl(url)
  const low = u.toLowerCase()
  if (KW_LOSSLESS_QUALITIES.has(quality)) {
    if (/\.(?:mp3|m4a|aac|ogg|wma)(?:$|[?#])/i.test(low)) return '有损格式'
    if (/[?&](?:br|bitrate)=(?:99|128|128kmp3)(?:&|$)/i.test(low)) return '低码率'
    if (/bitrate\$(?:99|128)(?:&|$)/i.test(low)) return '低码率'
  }
  if (quality === '320k') {
    if (/\.(?:m4a|aac|ogg|wma)(?:$|[?#])/i.test(low)) return '低码率格式'
    if (/128kmp3|[?&]br=128k|bitrate\$99/i.test(low)) return '128k'
  }
  return ''
}

const kwExpectsLossless = (quality) => KW_LOSSLESS_QUALITIES.has(quality)
const kwCheckResponseQuality = (name, quality, info, url) => {
  if (!kwExpectsLossless(quality)) return
  const fmt = String((info && info.format) || '').toLowerCase()
  const br = Number(String((info && info.bitrate) || '').replace(/[^\d]/g, '')) || 0
  if (fmt && fmt !== 'flac') throw contentError(name + ': 实返 ' + fmt + '，未达无损')
  if (br && br < MIN_AUDIO_KBPS) throw contentError(name + ': 实返 ' + br + 'kbps，未达 ' + MIN_AUDIO_KBPS + 'kbps')
  if (kwUrlDowngradeReason(url, quality)) throw contentError(name + ': 无损档仅返回有损直链')
}

// 所有酷我路由共用校验：热链/试听链接与低音质冒充高音质一律按内容错误处理，不触发冷却。
const kwWrap = (name, fn) => async (songmid, quality, musicInfo = {}) => {
  const raw = await fn(songmid, quality, musicInfo || {})
  const url = normalizeUrl(raw)
  if (!/^https?:\/\//i.test(url)) throw contentError(name + ': 无有效链接')
  if (isKuwoHotlinkRiskUrl(url)) throw contentError(name + ': 热链/试听链接')
  const downgraded = kwUrlDowngradeReason(url, quality)
  if (downgraded) throw contentError(name + ': 实返' + downgraded + '，未达 ' + quality)
  return url
}

const KW_BACKENDS_RAW = [
  // 首选：星海自建后端直出酷我真无损 FLAC（与酷狗母带共用 yy.kxwa.top 令牌与通道）
  {
    name: '迴·星海酷我无损',
    fetch: (songmid, quality, musicInfo = {}) => hbXinghaiKw(songmid, quality, musicInfo),
  },
  {
    name: 'MF·Thomas 酷我',
    fetch: async (songmid, quality, musicInfo = {}) => {
      const rid = getKwRid(musicInfo, songmid)
      if (!rid) throw contentError('Thomas 酷我: 缺少 rid')
      return mfThomas('kw', rid, quality)
    },
  },
  {
    name: '酷我手机版',
    fetch: async (songmid, quality, musicInfo = {}) => {
      const br = KW_BR_MAP[quality]
      if (!br) throw new Error('酷我手机版: 不支持的音质')
      const rid = getKwRid(musicInfo, songmid)
      if (!rid) throw new Error('酷我手机版: 缺少 rid')
      const res = await httpFetch('https://nmobi.kuwo.cn/mobi.s?f=web&user=0&source=kwplayerhd_ar_4.3.0.8_tianbao_T1A_qirui.apk&type=convert_url_with_sign&rid=' + encodeURIComponent(rid) + '&br=' + br, {
        method: 'GET', timeout: 5000, headers: { 'User-Agent': 'Mozilla/5.0', Accept: 'application/json' },
      })
      const d = res.body
      const data = d && d.code === 200 ? d.data : null
      const url = data && (data.url || data.surl)
      if (url) {
        kwCheckResponseQuality('酷我手机版', quality, data, url)
        return url
      }
      throw new Error('酷我手机版: 无数据')
    },
  },
  {
    name: '酷我官方',
    fetch: async (songmid, quality, musicInfo = {}) => {
      const br = KW_BR_MAP[quality]
      if (!br) throw new Error('酷我官方: 不支持的音质')
      const rid = getKwRid(musicInfo, songmid)
      if (!rid) throw new Error('酷我官方: 缺少 rid')
      const res = await httpFetch('https://mobi.kuwo.cn/mobi.s?f=web&rid=' + encodeURIComponent(rid) + '&br=' + br + '&source=jiakong&type=convert_url_with_sign&surl=1', {
        method: 'GET', timeout: 5000, headers: { 'User-Agent': 'Mozilla/5.0', Accept: 'application/json' },
      })
      const d = res.body
      const data = d && d.code === 200 ? d.data : null
      const url = data && (data.surl || data.url)
      if (url) {
        kwCheckResponseQuality('酷我官方', quality, data, url)
        return url
      }
      throw new Error('酷我官方: 无数据')
    },
  },
  {
    name: 'ikun酷我',
    fetch: async (songmid, quality, musicInfo = {}) => {
      const songId = getKwRid(musicInfo, songmid)
      if (!songId) throw new Error('ikun酷我: 缺少 rid')
      const res = await httpFetch('https://c.wwwweb.top/music/url', {
        method: 'POST', timeout: 5000,
        headers: { 'Content-Type': 'application/json', 'User-Agent': 'lx-music-request/2.9.0' },
        body: JSON.stringify({ source: 'kw', musicId: songId, quality }),
      })
      const d = res.body
      if (d && d.code === 200 && d.url && !isKuwoHotlinkRiskUrl(d.url)) return d.url
      throw new Error('ikun酷我: ' + ((d && (d.message || d.msg)) || '无数据'))
    },
  },
  {
    name: '极数本源酷我',
    fetch: async (songmid, quality, musicInfo = {}) => {
      const q = KW_APIZERO_Q_MAP[quality]
      if (!q) throw new Error('极数本源酷我: 不支持的音质')
      const keyword = getKwKeyword(musicInfo, songmid)
      if (!keyword) throw new Error('极数本源酷我: 缺少关键词')
      const headers = { 'User-Agent': 'Mozilla/5.0', Accept: 'application/json' }
      if (APIZERO_KEY) headers['X-Api-Key'] = APIZERO_KEY
      let musicId = String(musicInfo.rid || musicInfo.musicrid || '').replace(/^MUSIC_/, '').trim()
      if (!musicId || !/^\d+$/.test(musicId)) {
        const searchUrl = 'https://apione.apibyte.cn/kwmusic?action=search&type=music&page=0&size=5&quality=' + encodeURIComponent(q) + '&keyword=' + encodeURIComponent(keyword)
        const searchRes = await httpFetch(searchUrl, { method: 'GET', timeout: 5000, headers })
        const rows = (searchRes.body && Array.isArray(searchRes.body.data)) ? searchRes.body.data : []
        musicId = (rows[0] && (rows[0].rid || rows[0].music_id || rows[0].id)) || ''
      }
      if (!musicId) throw new Error('极数本源酷我: 缺少 music_id')
      const res = await httpFetch('https://apione.apibyte.cn/kwmusic?action=music_url&music_id=' + encodeURIComponent(musicId) + '&quality=' + encodeURIComponent(q), {
        method: 'GET', timeout: 5000, headers,
      })
      const play = extractAnyPlayableUrl(res.body)
      if (play && !isKuwoHotlinkRiskUrl(play)) return play
      throw new Error('极数本源酷我: 无可用直链')
    },
  },
  {
    name: '云萌阁酷我',
    fetch: async (songmid, quality, musicInfo = {}) => {
      if (!YUNMGE_TOKEN) throw new Error('云萌阁酷我: 未配置 token')
      const keyword = getKwKeyword(musicInfo, songmid)
      if (!keyword) throw new Error('云萌阁酷我: 缺少歌曲名')
      const res = await httpFetch('https://api.yunmge.com/api/song_kuwo?token=' + encodeURIComponent(YUNMGE_TOKEN) + '&name=' + encodeURIComponent(keyword) + '&n=1&num=10', {
        method: 'GET', timeout: 5000, headers: { 'User-Agent': 'Mozilla/5.0', Accept: 'application/json' },
      })
      const d = res.body
      const list = (d && d.data && d.data.all_bitrates) || (d && d.all_bitrates) || []
      const lossless = kwExpectsLossless(quality)
      const prefer = quality === '128k' ? [128, '128', '128kmp3']
        : quality === '320k' ? [320, '320', '320kmp3', 128, '128kmp3']
          : [4000, '4000', '4000kflac', 'flac24bit', 2000, '2000', '2000kflac', 'flac', 'lossless']
      let picked = ''
      if (Array.isArray(list)) {
        for (const p of prefer) {
          const item = list.find(x => x && (x.bitrate === p || x.label === p) && x.play_url)
          if (item) { picked = item.play_url; break }
        }
        if (!picked && !lossless) {
          const first = list.find(x => x && x.play_url)
          if (first) picked = first.play_url
        }
      }
      if (!picked && lossless) throw contentError('云萌阁酷我: 未提供无损直链')
      const play = picked || extractAnyPlayableUrl(d)
      if (play && !isKuwoHotlinkRiskUrl(play)) return play
      throw contentError('云萌阁酷我: ' + ((d && d.msg) || '无可用直链'))
    },
  },
  {
    name: 'HYWmusic',
    fetch: async (songmid, quality) => getHywUrl('kw', songmid, quality),
  },
]
const KW_BACKENDS = KW_BACKENDS_RAW.map(b => ({
  name: b.name,
  fetch: kwWrap(b.name, b.fetch),
}))


// ==================== 星海 · 酷狗母带直连（yy.kxwa.top 自建后端） ====================
// 2026-12-16 实测：服务器签发 xh3 令牌后按 songmid/hash 直出酷狗文件，
// 晴天 flac 31.6MB / hires 55.4MB / master 121.7MB，均为真 FLAC（206 + fLaC），
// 单次取链 200~500ms（含令牌 500ms 左右）。令牌 300s 有效，提前 60s 换新。
const HB_XH_BASE = 'https://yy.kxwa.top/lx/api/'
const HB_XH_CLIENT = 'XingHaiMusicSource/v3.2.23 (Android)'
const HB_XH_DEVICE = 'lx-online-' + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4)
const HB_XH_Q = { '128k': '128k', '320k': '320k', flac: 'flac', flac24bit: 'master', hires: 'hires', master: 'master', atmos: 'atmos', atmos_plus: 'atmos' }
// 实返档位排名：低于请求档的内容错误（不冷却），交给下一条路由。
const HB_XH_RANK = { '128k': 0, '320k': 1, flac: 2, hires: 3, master: 4, atmos: 4 }
const HB_XH_MIN_RANK = { '128k': 0, '320k': 1, flac: 2, flac24bit: 2, hires: 3, master: 4, atmos: 4, atmos_plus: 4 }
let hbXhToken = ''
let hbXhTokenAt = 0
let hbXhTokenPending = null
let hbXhTokenFailAt = 0

const hbXhGetToken = async () => {
  const res = await httpFetch(HB_XH_BASE + 'token.php?device_id=' + encodeURIComponent(HB_XH_DEVICE), {
    method: 'GET', timeout: 1800,
    headers: { 'User-Agent': 'lx-music', 'X-Client': HB_XH_CLIENT },
  })
  const d = res.body
  const tk = d && d.data && d.data.token
  return typeof tk === 'string' ? tk : ''
}

const hbXhEnsureToken = async (force = false) => {
  if (!force && hbXhToken && Date.now() - hbXhTokenAt < 240000) return hbXhToken
  // 令牌端点 2026-12-28 实测偶发 503 连接超时：失败后 60 秒内直接判无令牌，
  // 避免每次取链都空等 4 秒把网易母带档的 7 秒预算耗尽；其他无损路由仍可兜底。
  if (!force && !hbXhToken && Date.now() - hbXhTokenFailAt < 60000) return ''
  if (!hbXhTokenPending) hbXhTokenPending = hbXhGetToken().catch(() => '')
  let tk = ''
  try { tk = await hbXhTokenPending } catch (e) { tk = '' }
  hbXhTokenPending = null
  if (tk) {
    hbXhToken = tk
    hbXhTokenAt = Date.now()
    hbXhTokenFailAt = 0
  } else if (!hbXhToken) {
    hbXhTokenFailAt = Date.now()
  }
  return hbXhToken
}

const hbXinghaiKg = async (songmid, quality, musicInfo = {}) => {
  const q = HB_XH_Q[quality]
  if (!q) throw contentError('星海酷狗: 不支持的音质')
  const hash = String(musicInfo.hash || songmid || '').trim()
  const mid = String(musicInfo.songmid || hash).trim()
  if (!mid && !hash) throw contentError('星海酷狗: 缺少 songmid/hash')
  const params = ['source=kg', 'quality=' + q, 'songmid=' + encodeURIComponent(mid), 'mainHash=' + encodeURIComponent(hash)]
  const albumId = musicInfo.albumId || musicInfo.album_id || ''
  if (albumId) params.push('albumId=' + encodeURIComponent(albumId))
  const api = HB_XH_BASE + '?' + params.join('&')

  let d = null
  for (let attempt = 0; attempt < 2; attempt++) {
    const tk = await hbXhEnsureToken(attempt > 0)
    if (!tk) throw contentError('星海酷狗: 获取令牌失败')
    let res
    try {
      res = await httpFetch(api, {
        method: 'GET', timeout: 4000,
        headers: { 'User-Agent': 'lx-music', 'X-Client': HB_XH_CLIENT, 'X-Token': tk },
      })
    } catch (e) {
      // 瞬时网络失败不冷却（本后端是酷狗首选，冷却会降级 10 分钟）
      throw contentError('星海酷狗: ' + ((e && e.message) || '网络错误'))
    }
    d = res.body
    const auth = d && d.auth
    if (auth && (auth.tk_mismatch === true || auth.tk_error || auth.device_id === 'untrusted-token')) {
      hbXhToken = ''; hbXhTokenAt = 0
      continue
    }
    break
  }
  if (!d || typeof d !== 'object') throw contentError('星海酷狗: 响应异常')
  if (Number(d.code) !== 200 || !d.url) throw contentError('星海酷狗: ' + (d.msg || ('code ' + d.code)))
  // 档位闸门：上游静默降级（如 master 实返 flac/320k）时，低于当前请求档就判内容错误换路由。
  const gotRank = HB_XH_RANK[d.quality]
  const wantRank = HB_XH_MIN_RANK[quality]
  if (typeof gotRank === 'number' && typeof wantRank === 'number' && gotRank < wantRank) {
    throw contentError('星海酷狗: 实返 ' + d.quality + '，未达 ' + quality)
  }
  return normalizeUrl(d.url)
}

// ---------- 星海酷我无损（同一自建通道，source=kw；实测直出真 FLAC） ----------
// 酷我最高标准无损为 2000k flac；flac24bit/hires/atmos/master 全部统一按 flac 请求，
// 确保高音质档实返无损 FLAC 而非 AAC 48k / 128k MP3。
const HB_XH_KW_Q = { '128k': '128k', '320k': '320k', flac: 'flac', flac24bit: 'flac', hires: 'flac', atmos: 'flac', atmos_plus: 'flac', master: 'flac' }
const HB_XH_KW_RANK = { '128k': 0, '320k': 1, flac: 2, master: 3, atmos: 3 }
const HB_XH_KW_MIN_RANK = { '128k': 0, '320k': 1, flac: 2, flac24bit: 2, hires: 2, atmos: 2, atmos_plus: 2, master: 2 }

const hbXinghaiKw = async (songmid, quality, musicInfo = {}) => {
  const q = HB_XH_KW_Q[quality]
  if (!q) throw contentError('星海酷我: 不支持的音质')
  const rid = getKwRid(musicInfo, songmid)
  if (!rid) throw contentError('星海酷我: 缺少 rid')
  const params = ['source=kw', 'quality=' + q, 'songmid=' + encodeURIComponent(rid), 'mainHash=' + encodeURIComponent(rid)]
  const api = HB_XH_BASE + '?' + params.join('&')

  let d = null
  for (let attempt = 0; attempt < 2; attempt++) {
    const tk = await hbXhEnsureToken(attempt > 0)
    if (!tk) throw contentError('星海酷我: 获取令牌失败')
    let res
    try {
      res = await httpFetch(api, {
        method: 'GET', timeout: 4000,
        headers: { 'User-Agent': 'lx-music', 'X-Client': HB_XH_CLIENT, 'X-Token': tk },
      })
    } catch (e) {
      throw contentError('星海酷我: ' + ((e && e.message) || '网络错误'))
    }
    d = res.body
    const auth = d && d.auth
    if (auth && (auth.tk_mismatch === true || auth.tk_error || auth.device_id === 'untrusted-token')) {
      hbXhToken = ''; hbXhTokenAt = 0
      continue
    }
    break
  }
  if (!d || typeof d !== 'object') throw contentError('星海酷我: 响应异常')
  if (Number(d.code) !== 200 || !d.url) throw contentError('星海酷我: ' + (d.msg || ('code ' + d.code)))
  // 档位闸门：拒绝上游静默降级（quality_fallback=1、实返 128k/320k MP3 或格式非 FLAC）。
  const gotRank = HB_XH_KW_RANK[d.quality]
  const wantRank = HB_XH_KW_MIN_RANK[quality]
  if (typeof gotRank === 'number' && typeof wantRank === 'number' && gotRank < wantRank) {
    throw contentError('星海酷我: 实返 ' + d.quality + '/' + (d.format || '未知格式') + '，未达 ' + quality)
  }
  if (d.quality_fallback === 1 || d.quality_fallback === true) {
    throw contentError('星海酷我: 上游降级兜底返回 ' + (d.quality || '未知音质') + '，未达 ' + quality)
  }
  if (kwExpectsLossless(quality)) {
    const fmt = String(d.format || '').toLowerCase()
    if (fmt && fmt !== 'flac') throw contentError('星海酷我: 实返 ' + fmt + '，未达无损')
    const br = Number(String(d.br || '').replace(/[^\d]/g, '')) || 0
    if (br && br < MIN_AUDIO_KBPS) throw contentError('星海酷我: 实返 ' + br + 'kbps，未达 ' + MIN_AUDIO_KBPS + 'kbps')
  }
  return normalizeUrl(d.url)
}

// ---------- 星海网易母带（同一 yy.kxwa.top 自建通道，source=wy；实测直出真 FLAC） ----------
// 网易最高档为 master（jymaster，24bit+）；flac24bit 优先按 master 请求、闸门最低接受 flac 档，
// hires 要求实返 hires 及以上，master 要求实返 master。任何有损/降级返回一律判内容错误，交给下一条路由。
const HB_XH_WY_Q = { '128k': '128k', '320k': '320k', flac: 'flac', flac24bit: 'master', hires: 'hires', master: 'master', atmos: 'atmos', atmos_plus: 'atmos' }
const hbXinghaiWy = async (songmid, quality, musicInfo = {}) => {
  const q = HB_XH_WY_Q[quality]
  if (!q) throw contentError('星海网易: 不支持的音质')
  const id = String(songmid || musicInfo.hash || '').trim()
  if (!id) throw contentError('星海网易: 缺少歌曲 ID')
  const params = ['source=wy', 'quality=' + q, 'songmid=' + encodeURIComponent(id)]
  const api = HB_XH_BASE + '?' + params.join('&')
  let d = null
  for (let attempt = 0; attempt < 2; attempt++) {
    const tk = await hbXhEnsureToken(attempt > 0)
    if (!tk) throw contentError('星海网易: 获取令牌失败')
    let res
    try {
      res = await httpFetch(api, {
        method: 'GET', timeout: 4000,
        headers: { 'User-Agent': 'lx-music', 'X-Client': HB_XH_CLIENT, 'X-Token': tk },
      })
    } catch (e) {
      throw contentError('星海网易: ' + ((e && e.message) || '网络错误'))
    }
    d = res.body
    const auth = d && d.auth
    if (auth && (auth.tk_mismatch === true || auth.tk_error || auth.device_id === 'untrusted-token')) {
      hbXhToken = ''; hbXhTokenAt = 0
      continue
    }
    break
  }
  if (!d || typeof d !== 'object') throw contentError('星海网易: 响应异常')
  if (Number(d.code) !== 200 || !d.url) throw contentError('星海网易: ' + (d.msg || ('code ' + d.code)))
  // 档位闸门：拒绝上游静默降级（如请求 master 却实返 flac/320k MP3 或 quality_fallback=1）。
  const gotRank = HB_XH_RANK[d.quality]
  const wantRank = HB_XH_MIN_RANK[quality]
  if (typeof gotRank === 'number' && typeof wantRank === 'number' && gotRank < wantRank) {
    throw contentError('星海网易: 实返 ' + d.quality + '，未达 ' + quality)
  }
  if (d.quality_fallback === 1 || d.quality_fallback === true) {
    throw contentError('星海网易: 上游降级兜底返回 ' + (d.quality || '未知音质') + '，未达 ' + quality)
  }
  if (isLosslessQuality(quality)) {
    const fmt = String(d.format || '').toLowerCase()
    if (fmt && fmt !== 'flac') throw contentError('星海网易: 实返 ' + fmt + '，未达无损')
    const br = Number(String(d.br || '').replace(/[^\d]/g, '')) || 0
    const minBr = (LOSSLESS_MIN_KBPS[quality] || 500) * 1000
    if (br && br < minBr) throw contentError('星海网易: 实返 ' + Math.round(br / 1000) + 'kbps，未达 ' + quality)
  }
  return normalizeUrl(d.url)
}

// ==================== 酷狗后端池 ====================
// 酷狗 v5 签名直连（gateway.kugou.com/v5/url，2026-11-21 实测免费歌曲返回直链）
const KG_V5_SIGN_A = 'OIlwieks28dk2k092lksi2UIkp'
const KG_V5_KEY_SEED = '57ae12eb6890223e355ccfcb74edf70d'

const sortedParams = (obj, sep) => {
  const keys = Object.keys(obj).sort()
  return keys.map((k, i) => k + '=' + obj[k] + (i !== keys.length - 1 ? sep : '')).join('')
}

const kgV5Url = async (hash, albumId, albumAudioId, quality) => {
  const qMap = { '128k': '128', '320k': '320', flac: 'flac', flac24bit: 'high' }
  const normalizedHash = String(hash || '').toLowerCase()
  const mid = randomGuid()
  const appid = '1005'
  const userid = '0'
  // Thomas MF 修正版：key 必须混入 appid / mid / userid，旧版只签 hash 会被上游拒绝。
  const key = md5(normalizedHash + KG_V5_KEY_SEED + appid + mid + userid)
  const params = {
    quality: qMap[quality] || '128', hash: normalizedHash, mid, appid, userid, key,
    album_id: albumId || '0', album_audio_id: albumAudioId || '0',
    clienttime: Math.floor(Date.now() / 1000), token: '', area_code: 1, module: '',
    ssa_flag: 'is_fromtrack', clientver: '12029', vipType: 6, ptype: 0,
    auth: '', mtype: 0, behavior: 'play', pid: 2, dfid: '-', pidversion: 3001,
    secret: randomGuid(),
  }
  const signature = md5(KG_V5_SIGN_A + sortedParams(params, '') + KG_V5_SIGN_A)
  const api = 'https://gateway.kugou.com/v5/url?' + sortedParams(params, '&') + '&signature=' + signature
  const res = await httpFetch(api, {
    method: 'GET', timeout: 4500,
    headers: {
      'User-Agent': 'Android800-AndroidPhone-12029-56-0-starlive-ctnet(13)',
      'KG-THash': '595ff94', 'KG-FAKE': userid, 'KG-Rec': '1', 'KG-RC': '1',
      'x-router': 'tracker.kugou.com',
    },
  })
  const d = res.body
  if (d && d.status === 1 && Array.isArray(d.url) && d.url[0]) return d.url[0]
  if (d && d.status === 2) throw contentError('酷狗v5: 需要会员/付费（无登录态仅试听）')
  throw new Error('酷狗v5: ' + ((d && (d.err_code || d.status)) || '无数据'))
}

const kgWrap = (name, fn) => async (songmid, quality, musicInfo = {}) => {
  const url = normalizeUrl(await fn(songmid, quality, musicInfo || {}))
  if (!/^https?:\/\//i.test(url)) throw contentError(name + ': 无有效链接')
  if (isLosslessQuality(quality) && (audioUrlLooksLossy(url) || !audioUrlLooksFlac(url))) {
    throw contentError(name + ': 无损档返回非 FLAC 直链')
  }
  return url
}
// 酷狗 Thomas lossless：实测 52.83MB FLAC（约 1647kbps，达 1600k 门槛）。
// 上游 hires/jymaster 对无登录态会静默降级为 C2000 M4A（有损），必须拒绝；高清档统一走 lossless。
const thomasKgLossless = async (hash) => {
  let lastError = '无可用直链'
  // 实测该公益接口偶发挂起（约 1/5），单次 2.5 秒超时后立即重试一次，避免占满 7 秒预算。
  for (let attempt = 0; attempt < 2; attempt++) {
    let res
    try {
      res = await httpFetch('https://musicapi.haitangw.net/music/kg_song_kw.php?' + objToForm({ id: hash, type: 'json', level: 'lossless' }), {
        method: 'GET', timeout: 2500,
        headers: { 'User-Agent': 'Mozilla/5.0', Accept: 'application/json' },
      })
    } catch (e) {
      lastError = (e && e.message) || '请求超时'
      continue
    }
    const d = res.body
    const url = d && d.data && (d.data.url || d.data.music_url)
    if (!d || Number(d.code) !== 200 || !url || url === 'None') {
      lastError = (d && (d.msg || d.message)) || '无可用直链'
      continue
    }
    if (audioUrlLooksLossy(url) || !audioUrlLooksFlac(url)) {
      lastError = 'lossless 仅返回有损音频'
      continue
    }
    return url
  }
  throw contentError('Thomas 酷狗: ' + lastError)
}
const KG_BACKENDS_RAW = [
  {
    name: 'MF·Thomas 酷狗',
    fetch: async (songmid, quality, musicInfo = {}) => {
      const hash = musicInfo.hash || musicInfo.songmid || songmid
      if (!hash) throw contentError('Thomas 酷狗: 缺少 hash')
      // 仅接受真无损 FLAC（拒绝上游静默返回的 C2000/M800 等有损 M4A/MP3）
      return thomasKgLossless(hash)
    },
  },
  // 星海自建后端直出酷狗母带（真 FLAC）；当前上游 403 时仍作后备，恢复后可直出母带
  { name: '迴·星海酷狗母带', fetch: hbWrap('星海酷狗', hbXinghaiKg) },
  {
    name: 'HYWmusic',
    fetch: async (songmid, quality) => getHywUrl('kg', songmid, quality),
  },
]
const KG_BACKENDS = KG_BACKENDS_RAW.map(b => ({ name: b.name, fetch: kgWrap(b.name, b.fetch) }))

// ==================== 咪咕后端池 ====================
// 排序策略（春·惊蛰）：实测可用的 MF 咪咕 PC / 温·咪咕前置；旧官方 v2.2、直接源、
// 自建 H5/v2.4 依次兜底，需要用户 key 的 HYW 放最后。
const extractMiguUrl = (d) => extractUrl(d, [
  ['url'], ['playUrl'], ['play_url'],
  ['data'], ['data', 'url'], ['data', 'playUrl'], ['data', 'play_url'],
  ['data', 'data', 'url'], ['data', 'data', 'playUrl'],
  ['data', 'walkmanInfo', 'playUrl'], ['walkmanInfo', 'playUrl'],
  ['result', 'url'], ['result', 'playUrl'],
])

const getMiguContentIds = (musicInfo = {}, fallback = '') => {
  const contentId = musicInfo.contentId || musicInfo.content_id || musicInfo.contentid || musicInfo.songId || musicInfo.songid || musicInfo.id || fallback
  const copyrightId = musicInfo.copyrightId || musicInfo.copyright_id || musicInfo.copyrightid || musicInfo.songmid || musicInfo.hash || fallback
  return { contentId: String(contentId || '').trim(), copyrightId: String(copyrightId || '').trim() }
}

// LX 的咪咕 musicInfo 通常只带 copyrightId（songmid），没有真实 contentId；
// 而自建 H5 v2.4 接口的 contentId 必须是真实值，否则上游 500。
// 这里用咪咕公开搜索接口按「歌名 + 歌手」匹配，解析出真实 contentId/copyrightId 并缓存。
const MIGU_ID_CACHE_TTL_MS = 21600000 // 6 小时
const miguIdCache = new Map()

const fetchMiguSearch = async (keyword) => {
  const url = 'https://app.c.nf.migu.cn/MIGUM2.0/v1.0/content/search_all.do?text='
    + encodeURIComponent(keyword)
    + '&pageNo=1&pageSize=10&searchSwitch=' + encodeURIComponent('{"song":1}')
  const res = await httpFetch(url, {
    method: 'GET', timeout: 5000,
    headers: {
      'User-Agent': 'Mozilla/5.0 (Linux; Android 12) AppleWebKit/537.36',
      Accept: 'application/json',
      Referer: 'https://m.music.migu.cn/',
    },
  })
  const d = res.body
  const rows = (d && d.songResultData && d.songResultData.result) || []
  return Array.isArray(rows) ? rows : []
}

const normalizeCn = (s) => String(s || '').toLowerCase().replace(/\s+/g, '').replace(/[(（].*?[)）]/g, '')

const resolveMiguIds = async (musicInfo = {}, songmid = '') => {
  const cacheKey = 'mgid_' + songmid
  const cached = miguIdCache.get(cacheKey)
  if (cached && Date.now() - cached.timestamp < MIGU_ID_CACHE_TTL_MS) return cached.ids

  // 已同时具备真实 contentId 与 copyrightId 时直接使用，不再额外搜索。
  const supplied = getMiguContentIds(musicInfo, songmid)
  const hasSuppliedContentId = !!(musicInfo.contentId || musicInfo.content_id || musicInfo.contentid)
  if (hasSuppliedContentId && supplied.contentId && supplied.copyrightId) {
    miguIdCache.set(cacheKey, { ids: supplied, timestamp: Date.now() })
    return supplied
  }

  // 先按歌名+歌手匹配，再按歌名匹配
  const name = musicInfo.name || musicInfo.songName || musicInfo.title || ''
  const singer = musicInfo.singer || musicInfo.artist || musicInfo.author || ''
  const candidates = []
  if (name && singer) candidates.push((name + ' ' + singer).trim())
  if (name) candidates.push(name)

  const normName = normalizeCn(name)
  const normSinger = normalizeCn(singer)
  for (const keyword of candidates) {
    let rows = []
    try { rows = await fetchMiguSearch(keyword) } catch (e) { rows = [] }
    let hit = null
    for (const row of rows) {
      if (!row || !row.contentId || !row.copyrightId) continue
      const rowName = normalizeCn(row.name)
      const rowSinger = normalizeCn((row.singers || []).map(x => x && x.name).join(','))
      const nameOk = normName ? (rowName === normName || rowName.indexOf(normName) >= 0) : true
      const singerOk = normSinger ? rowSinger.indexOf(normSinger) >= 0 : true
      if (nameOk && singerOk) { hit = row; break }
    }
    if (!hit) continue
    const ids = { contentId: String(hit.contentId).trim(), copyrightId: String(hit.copyrightId).trim() }
    miguIdCache.set(cacheKey, { ids, timestamp: Date.now() })
    return ids
  }

  // 搜索无结果：回退到 musicInfo 自带字段（若有真实 contentId 则可用）
  const guess = getMiguContentIds(musicInfo, songmid)
  const hasRealContentId = !!(musicInfo.contentId || musicInfo.content_id || musicInfo.contentid)
  if (hasRealContentId && guess.contentId && guess.copyrightId) {
    miguIdCache.set(cacheKey, { ids: guess, timestamp: Date.now() })
    return guess
  }
  throw new Error('咪咕搜索解析: 未匹配到歌曲（' + String(name || songmid || '').slice(0, 40) + '）')
}

const miguFetchH5v24 = async (ids, toneFlag) => {
  const api = MIGU_H5V24_BASE
    + '?token=' + encodeURIComponent(MIGU_H5V24_TOKEN)
    + '&contentId=' + encodeURIComponent(ids.contentId)
    + '&copyrightId=' + encodeURIComponent(ids.copyrightId)
    + '&toneFlag=' + encodeURIComponent(toneFlag)
  const res = await httpFetch(api, {
    method: 'GET', timeout: 4000,
    headers: {
      'User-Agent': 'Mozilla/5.0 (Linux; Android)',
      Koneko: MIGU_H5V24_KONEKO,
      ynx: MIGU_H5V24_YNX,
      des: MIGU_H5V24_DES,
      Accept: 'application/json',
    },
  })
  const d = res.body
  const play = extractMiguUrl(d)
  if (play && !isMiguInvalidUrl(play)) return play
  throw new Error('自建咪咕H5v2.4: ' + ((d && (d.msg || d.message)) || '无可用直链'))
}

// 咪咕官方 listen-url v2.4：songId 用 copyrightId（resourceType=E），返回 data[0].url
const miguAppV24 = async (copyrightId, toneFlag) => {
  const api = MIGU_APP_V24 + '?netType=01&resourceType=E&songId=' + encodeURIComponent(copyrightId) + '&toneFlag=' + encodeURIComponent(toneFlag)
  const res = await httpFetch(api, {
    method: 'GET', timeout: 5000,
    headers: {
      channel: '014000D',
      token: MIGU_APP_TOKEN,
      aversionid: MIGU_AVERSIONID,
      'User-Agent': 'Mozilla/5.0 (Linux; Android 12) AppleWebKit/537.36',
    },
  })
  const d = res.body
  const list = (d && d.data) || []
  const url = (Array.isArray(list) ? list[0] : list) && (Array.isArray(list) ? list[0].url : list.url)
  const play = normalizeUrl(url || '')
  if (play && !isMiguInvalidUrl(play)) return play
  throw new Error('咪咕官方v2.4: ' + ((d && d.info) || '无可用直链'))
}

// 咪咕官方 listen-url v2.2：轻头（channel+uid），返回 data.url
const miguAppV22 = async (copyrightId, toneFlag) => {
  const api = MIGU_APP_V22 + '?netType=01&resourceType=E&songId=' + encodeURIComponent(copyrightId) + '&toneFlag=' + encodeURIComponent(toneFlag)
  const res = await httpFetch(api, {
    method: 'GET', timeout: 5000,
    headers: { channel: '0146951', uid: '0', 'User-Agent': 'Mozilla/5.0 (Linux; Android 12)' },
  })
  const d = res.body
  let play = normalizeUrl((d && d.data && (d.data.url || d.data.playUrl)) || '')
  if (play.startsWith('//')) play = 'https:' + play
  if (play && !isMiguInvalidUrl(play)) return play
  throw new Error('咪咕官方v2.2: ' + ((d && d.info) || '无可用直链'))
}

// Domdkw/MusicFree-migu：先取公开 PQ，再按原插件规则替换音质目录和扩展名。
const MIGU_MF_QUALITY = { '128k': 'PQ', '320k': 'HQ', flac: 'SQ', flac24bit: 'ZQ24', hires: 'ZQ24', master: 'ZQ24', atmos: 'ZQ24', atmos_plus: 'ZQ24' }
const MIGU_MF_PATH = {
  LQ: encodeURI('全曲试听/Mp3_64_22_16'),
  PQ: encodeURI('标清高清/MP3_128_16_Stero'),
  HQ: encodeURI('标清高清/MP3_320_16_Stero'),
  SQ: encodeURI('歌曲下载/flac'),
  ZQ24: encodeURI('歌曲下载/flac_24bit'),
}
const MIGU_MF_EXT = { LQ: '.mp3', PQ: '.mp3', HQ: '.mp3', SQ: '.flac', ZQ24: '.flac' }

const convertMiguQualityUrl = (url, quality) => {
  const target = MIGU_MF_QUALITY[quality]
  if (!target) throw contentError('咪咕PC: 不支持的音质')
  const clean = normalizeUrl(url).split('?')[0]
  const from = Object.keys(MIGU_MF_PATH).find(key => clean.includes(MIGU_MF_PATH[key]))
  if (!from) throw contentError('咪咕PC: 无法识别音质目录')
  let converted = clean.replace(MIGU_MF_PATH[from], MIGU_MF_PATH[target])
  const fromExt = MIGU_MF_EXT[from]
  if (fromExt && converted.toLowerCase().endsWith(fromExt)) {
    converted = converted.slice(0, -fromExt.length) + MIGU_MF_EXT[target]
  }
  return converted
}

const miguPcV1 = async (songmid, quality, musicInfo = {}) => {
  const ids = await resolveMiguIds(musicInfo, songmid)
  const query = objToForm({
    contentId: ids.contentId, copyrightId: ids.copyrightId,
    resourceType: String(musicInfo.resourceType || musicInfo.resource_type || '2'), toneFlag: 'PQ',
  })
  const res = await httpFetch('https://app.c.vip.migu.cn/MIGUM3.0/strategy/pc/listen/v1.0?' + query, {
    method: 'GET', timeout: 4500,
    headers: { Channel: '014X031', 'User-Agent': 'Mozilla/5.0', Accept: 'application/json' },
  })
  const d = res.body
  if (d && String(d.code) === '000000' && d.data && d.data.url) {
    return convertMiguQualityUrl(d.data.url, quality)
  }
  throw contentError('咪咕PC: ' + ((d && d.info) || '无可用直链'))
}

// 温·咪咕 MF（101.200.224.166/musicfree/wmg.js）：搜索补全 ID 后取真实 contentId。
const miguWenFetch = async (ids, toneFlag) => {
  const query = objToForm({
    key: MIGU_WEN_KEY, action: 'musicSource', id: ids.contentId,
    copyright_id: ids.copyrightId, resource_type: '2', quality: toneFlag,
  })
  const res = await httpFetch('http://101.200.224.166/musicfree/index.php?' + query, {
    method: 'GET', timeout: 4500,
    headers: { 'User-Agent': 'Mozilla/5.0', Accept: 'application/json' },
  })
  return normalizeUrl(res.body && res.body.url)
}
const miguWen = async (songmid, quality, musicInfo = {}) => {
  if (!MIGU_WEN_KEY) throw contentError('温·咪咕: 未配置 @migu_wen_key')
  const ids = await resolveMiguIds(musicInfo, songmid)
  const toneFlag = quality === '320k' ? 'HQ'
    : (quality === '128k' ? 'PQ' : (quality === 'flac' ? 'SQ' : 'ZQ24'))
  if (toneFlag === 'ZQ24') {
    const hiUrl = await miguWenFetch(ids, 'ZQ24').catch(() => '')
    if (hiUrl && await probeFlacUrl(hiUrl)) return hiUrl
    if (quality !== 'flac24bit' && quality !== 'hires' && quality !== 'master' && quality !== 'atmos' && quality !== 'atmos_plus') {
      throw contentError('温·咪咕: 无可用直链')
    }
    const sqUrl = await miguWenFetch(ids, 'SQ').catch(() => '')
    if (sqUrl) return sqUrl
    throw contentError('温·咪咕: 24bit 与 SQ 均无可用直链')
  }
  const url = await miguWenFetch(ids, toneFlag)
  if (url) return url
  throw contentError('温·咪咕: 无可用直链')
}

const mgWrap = (name, fn) => async (songmid, quality, musicInfo = {}) => {
  const url = normalizeUrl(await fn(songmid, quality, musicInfo || {}))
  if (!/^https?:\/\//i.test(url)) throw contentError(name + ': 无有效链接')
  if (isLosslessQuality(quality) && (!audioUrlLooksFlac(url) || audioUrlLooksLossy(url))) {
    throw contentError(name + ': 无损档返回非 FLAC 直链')
  }
  return url
}
const MG_BACKENDS_RAW = [
  {
    name: 'MF·咪咕 PC',
    fetch: miguPcV1,
  },
  {
    name: 'MF·温 咪咕',
    fetch: miguWen,
  },
  {
    name: '咪咕官方v2.2',
    fetch: async (songmid, quality, musicInfo = {}) => {
      const ids = getMiguContentIds(musicInfo, songmid)
      const copyrightId = ids.copyrightId || songmid
      if (!copyrightId) throw new Error('咪咕官方v2.2: 缺少 copyrightId')
      return miguAppV22(copyrightId, MG_TONE_FLAG_MAP[quality] || 'PQ')
    },
  },
  {
    name: 'Migu直接源',
    fetch: async (songmid, quality, musicInfo = {}) => {
      const level = MG_TONE_FLAG_MAP[quality] || 'PQ'
      const ids = getMiguContentIds(musicInfo, songmid)
      const copyrightId = ids.copyrightId || songmid
      const res = await httpFetch('https://music.migu.cn/v3/api/music/audioPlayer/getPlayInfo?copyrightId=' + encodeURIComponent(copyrightId) + '&type=1&level=' + level, {
        method: 'GET', timeout: 5000,
        headers: { 'User-Agent': 'Mozilla/5.0', Referer: 'https://music.migu.cn/' },
      })
      const d = res.body
      const play = extractMiguUrl(d)
      if (play && !isMiguInvalidUrl(play)) return play
      throw new Error('Migu直接源: 无数据')
    },
  },
  {
    name: 'Migu API',
    fetch: async (songmid, quality, musicInfo = {}) => {
      const qualityParam = MG_TONE_FLAG_MAP[quality] || 'PQ'
      const ids = getMiguContentIds(musicInfo, songmid)
      const copyrightId = ids.copyrightId || songmid
      const res = await httpFetch('https://app.c.nf.migu.cn/MIGUM2.0/strategy/listen-url/v2.2?copyrightId=' + encodeURIComponent(copyrightId) + '&quality=' + qualityParam, {
        method: 'GET', timeout: 5000,
        headers: { 'User-Agent': 'Mozilla/5.0', Accept: 'application/json', Referer: 'https://app.c.nf.migu.cn/' },
      })
      const d = res.body
      const play = extractMiguUrl(d)
      if (play && !isMiguInvalidUrl(play)) return play
      throw new Error('Migu API: ' + ((d && (d.info || d.msg)) || '无数据'))
    },
  },
  {
    name: '自建咪咕H5v2.4',
    fetch: async (songmid, quality, musicInfo = {}) => {
      if (!MIGU_H5V24_BASE || !MIGU_H5V24_TOKEN) throw new Error('自建咪咕H5v2.4: 未配置接口')
      const toneFlag = MG_TONE_FLAG_MAP[quality] || 'PQ'
      // 优先用 musicInfo 自带的真实 contentId；失败则走搜索解析兜底
      const guess = getMiguContentIds(musicInfo, songmid)
      const hasRealContentId = !!(musicInfo.contentId || musicInfo.content_id || musicInfo.contentid)
      if (hasRealContentId && guess.contentId && guess.copyrightId) {
        try { return await miguFetchH5v24(guess, toneFlag) } catch (e) { /* 落入搜索解析兜底 */ }
      }
      const ids = await resolveMiguIds(musicInfo, songmid)
      return miguFetchH5v24(ids, toneFlag)
    },
  },
  {
    name: '咪咕官方v2.4',
    fetch: async (songmid, quality, musicInfo = {}) => {
      const ids = getMiguContentIds(musicInfo, songmid)
      const copyrightId = ids.copyrightId || songmid
      if (!copyrightId) throw new Error('咪咕官方v2.4: 缺少 copyrightId')
      return miguAppV24(copyrightId, MG_TONE_FLAG_MAP[quality] || 'PQ')
    },
  },
  {
    name: 'HYWmusic',
    fetch: async (songmid, quality) => getHywUrl('mg', songmid, quality),
  },
]
const MG_BACKENDS = MG_BACKENDS_RAW.map(b => ({ name: b.name, fetch: mgWrap(b.name, b.fetch) }))

// ==================== 统一音源注册表（网易云 / 酷我 / QQ / 酷狗） ====================
// 平台名称、音质和后端在同一处注册，事件处理与初始化不再各自维护映射。
const SOURCE_CONFIG = {
  wy: { name: '网易云音乐', qualitys: MUSIC_QUALITY.wy, backends: WY_BACKENDS },
  kw: { name: '酷我音乐', qualitys: MUSIC_QUALITY.kw, backends: KW_BACKENDS },
  tx: { name: 'QQ音乐', qualitys: MUSIC_QUALITY.tx, backends: TX_BACKENDS },
  kg: { name: '酷狗音乐', qualitys: MUSIC_QUALITY.kg, backends: KG_BACKENDS },
}

// ==================== 歌曲 ID 提取与音质候选 ====================
const getSongIdBySource = (source, musicInfo = {}) => {
  if (source === 'kw') return getKwRid(musicInfo)
  if (source === 'kg') return musicInfo.hash || musicInfo.songmid || musicInfo.id || musicInfo.albumAudioId || ''
  if (source === 'mg') return musicInfo.copyrightId || musicInfo.copyright_id || musicInfo.contentId || musicInfo.songmid || musicInfo.id || musicInfo.hash || ''
  if (source === 'tx') return musicInfo.songmid || musicInfo.mediaMid || musicInfo.strMediaMid || musicInfo.id || musicInfo.hash || ''
  if (source === 'wy') return musicInfo.hash || musicInfo.songmid || musicInfo.id || '' // LX 网易源 hash 即数字 id
  return musicInfo.hash || musicInfo.songmid || musicInfo.id || ''
}

const uniq = (arr) => {
  const list = []
  for (const item of arr) {
    if (item && !list.includes(item)) list.push(item)
  }
  return list
}

// 保留请求档位语义（master/hires/atmos 不再一律压成 flac24bit），按档位逐级兜底；
// 高音质档优先取真母带/高解析，无更高档时可降到无损，但各后端无损闸门禁止返回有损文件。
const WALNUT_QUALITY_ALIAS = { master: 'flac24bit', atmos_plus: 'flac24bit', atmos: 'flac24bit', hires: 'flac24bit' }
const QUALITY_FALLBACKS = {
  master: ['master', 'flac24bit', 'hires', 'flac'],
  hires: ['hires', 'flac24bit', 'flac'],
  atmos_plus: ['atmos_plus', 'atmos', 'master', 'hires', 'flac24bit', 'flac'],
  atmos: ['atmos', 'atmos_plus', 'master', 'hires', 'flac24bit', 'flac'],
  flac24bit: ['flac24bit', 'hires', 'master', 'flac'],
  flac: ['flac'],
}
const getQualityCandidates = (source, requestedQuality) => {
  const supported = MUSIC_QUALITY[source] || [LOWEST_QUALITY]
  const normalized = supported.includes(requestedQuality) ? requestedQuality : WALNUT_QUALITY_ALIAS[requestedQuality]
  const requested = supported.includes(normalized) ? normalized : LOWEST_QUALITY
  const chain = QUALITY_FALLBACKS[requested] || [requested]
  const candidates = uniq(chain).filter(q => supported.includes(q))
  return candidates.length ? candidates : [LOWEST_QUALITY]
}

// ==================== 核心请求（日志 + 冷却 + 时间预算 + 顺序兜底） ====================
// 调度策略：顺序兜底 + 路由级冷却 + 单后端硬超时 + 逐级降音质。
// 网络/协议故障才冷却；歌曲不存在、未配置、无权限等内容错误不影响其他歌曲。
// Walnut 主流程默认 8 秒超时，留 1 秒给脚本桥接与播放器，避免 URL 已生成却被客户端取消。
const REQUEST_BUDGET_MS = 7000
const MIN_ATTEMPT_BUDGET_MS = 1200
const BACKEND_TIMEOUT_MS = 4500
const CONTENT_ERROR_PATTERN = /缺少|不支持|未配置|会员|付费|试听|无权限|无数据|歌曲下线|未匹配|暂无音源|鉴权失败|无可用直链/

const shouldCooldown = (error) => {
  const reason = (error && error.message) || String(error)
  return !(error && error.noCooldown) && !CONTENT_ERROR_PATTERN.test(reason)
}

const withTimeout = (promise, timeout, name) => new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error(name + ': 后端硬超时')), timeout)
  Promise.resolve(promise).then((value) => {
    clearTimeout(timer)
    resolve(value)
  }, (error) => {
    clearTimeout(timer)
    reject(error)
  })
})

const handleGetMusicUrl = async (source, musicInfo = {}, quality = LOWEST_QUALITY) => {
  const t0 = Date.now()
  let songId = getSongIdBySource(source, musicInfo)
  if (!songId && source === 'mg') {
    // 咪咕兜底：musicInfo 缺少 ID 时允许纯搜索解析（按歌名+歌手）
    const name = musicInfo.name || musicInfo.songName || musicInfo.title || ''
    const singer = musicInfo.singer || musicInfo.artist || musicInfo.author || ''
    if ((name + singer).trim()) songId = 'search:' + name + ' ' + singer
  }
  if (!songId) {
    Logger.error(source, '无法获取歌曲ID（musicInfo 缺少 id/hash/rid/copyrightId 等字段）')
    throw new Error('无法获取歌曲ID')
  }

  const sourceConfig = SOURCE_CONFIG[source]
  const backends = sourceConfig && sourceConfig.backends
  if (!backends || !backends.length) {
    Logger.error(source, '未知音源或没有可用后端: ' + source)
    throw new Error('未知音源或没有可用后端: ' + source)
  }

  const qualityCandidates = getQualityCandidates(source, quality)
  const deadline = t0 + REQUEST_BUDGET_MS

  // 失败冷却：跳过近期失败过的后端；若该平台全部后端都在冷却中则照常尝试
  const cooling = backends.filter(b => inBackendCooldown(source, b.name))
  const hot = backends.filter(b => !inBackendCooldown(source, b.name))
  const tryList = hot.length ? hot : backends
  if (cooling.length && hot.length) {
    Logger.info(source, '冷却跳过 ' + cooling.length + ' 个后端: ' + cooling.map(b => b.name).join(', '))
  }
  Logger.info(source, '取链开始 songId=' + songId + ' 请求音质=' + quality
    + ' 候选音质=' + qualityCandidates.join('/')
    + ' 后端=' + tryList.length + '/' + backends.length
    + (hot.length ? '' : '（全部冷却中，忽略冷却照常尝试）'))

  const errors = []
  const attemptedQualities = []
  const failedRoutes = new Set()
  let budgetExhausted = false

  outer:
  for (const targetQuality of qualityCandidates) {
    attemptedQualities.push(targetQuality)
    const cacheKey = buildCacheKey(source, songId, targetQuality)
    const cached = getCachedUrl(cacheKey)
    if (cached) {
      Logger.info(source, '缓存命中 ' + songId + ' ' + targetQuality + '（总耗时 ' + (Date.now() - t0) + 'ms）')
      return cached
    }

    for (const backend of tryList) {
      const routeKey = cooldownKey(source, backend.name)
      // 网络故障已在本次请求中确认，后续音质不再重复撞击同一路由。
      if (failedRoutes.has(routeKey)) continue
      const remaining = deadline - Date.now()
      if (remaining < MIN_ATTEMPT_BUDGET_MS) {
        budgetExhausted = true
        Logger.warn(source, '时间预算用尽（' + REQUEST_BUDGET_MS + 'ms），停止后续尝试')
        break outer
      }
      const at = Date.now()
      try {
        const url = await withTimeout(
          backend.fetch(songId, targetQuality, musicInfo),
          Math.min(BACKEND_TIMEOUT_MS, remaining),
          backend.name,
        )
        const ms = Date.now() - at
        if (isPlayableUrl(url, source)) {
          const clean = normalizeUrl(url)
          setCachedUrl(cacheKey, clean)
          clearBackendCooldown(source, backend.name)
          Logger.info(source, backend.name + ' 成功 ' + targetQuality + ' ' + ms + 'ms -> ' + clean.slice(0, 80))
          Logger.info(source, '取链完成 总耗时 ' + (Date.now() - t0) + 'ms（后端 ' + backend.name + '，音质 ' + targetQuality + '）')
          return clean
        }
        markBackendFail(source, backend.name, '返回无效URL')
        failedRoutes.add(routeKey)
        Logger.warn(source, backend.name + ' 返回无效URL ' + ms + 'ms（冷却 ' + Math.round(BACKEND_COOLDOWN_MS / 60000) + ' 分钟）')
        errors.push(targetQuality + ' ' + backend.name + ': 返回无效URL')
      } catch (e) {
        const ms = Date.now() - at
        const reason = (e && e.message) || String(e)
        const cool = shouldCooldown(e)
        if (cool) {
          markBackendFail(source, backend.name, reason)
          failedRoutes.add(routeKey)
        }
        Logger.warn(source, backend.name + ' 失败 ' + ms + 'ms ' + reason + (cool ? '' : '（内容错误，不冷却）'))
        errors.push(targetQuality + ' ' + backend.name + ': ' + reason)
      }
    }
  }

  const head = budgetExhausted
    ? '时间预算用尽，部分后端未及尝试（耗时 ' + (Date.now() - t0) + 'ms，已尝试音质：' + attemptedQualities.join(', ') + '）'
    : '所有后端均失败（耗时 ' + (Date.now() - t0) + 'ms，已尝试音质：' + attemptedQualities.join(', ') + '）'
  const summary = head + '\n' + errors.join('\n')
  Logger.error(source, '取链失败 ' + songId + ' —— ' + summary.replace(/\n/g, ' | '))
  throw new Error(summary)
}

// ==================== 事件注册 ====================
on(EVENT_NAMES.request, ({ action, source, info }) => {
  switch (action) {
    case 'musicUrl':
      return handleGetMusicUrl(source, info.musicInfo, info.type)
        .then(url => Promise.resolve(url))
        .catch(err => Promise.reject(err))
    default:
      return Promise.reject(new Error('action not support: ' + action))
  }
})

// ==================== 初始化 ====================
const musicSources = {}
MUSIC_SOURCE.forEach((item) => {
  const source = SOURCE_CONFIG[item]
  musicSources[item] = {
    name: source.name,
    type: 'music',
    actions: ['musicUrl'],
    qualitys: source.qualitys,
  }
})

send(EVENT_NAMES.inited, { openDevTools: false, sources: musicSources })

// 启动日志（同时写入环形缓冲，可用 __coconutLog.dump() 导出）
Logger.info('INIT', '两棵椰子树 冬·冬至·母带v5.9 已加载完成 (' + (env || 'unknown') + (version ? '，LX ' + version : '') + ')')
Logger.info('INIT', '平台顺序: ' + MUSIC_SOURCE.join(' -> '))
Logger.info('INIT', '后端数: ' + MUSIC_SOURCE.map(key => SOURCE_CONFIG[key].name + '=' + SOURCE_CONFIG[key].backends.length).join(' | '))
Logger.info('INIT', '兜底策略: MF/LX 顺序兜底 + 路由冷却 ' + Math.round(BACKEND_COOLDOWN_MS / 60000) + ' 分钟 + 单后端 ' + BACKEND_TIMEOUT_MS + 'ms + 总预算 ' + REQUEST_BUDGET_MS + 'ms')
Logger.info('INIT', '可选配置: @tx_cookie ' + (HAS_TX_COOKIE ? '已填写' : '未填')
  + ' | @wy_cookie ' + (HAS_WY_COOKIE ? '已填写' : '未填')
  + ' | @hyw_key ' + (HYW_CARD_KEY ? '已填写' : '未填')
  + ' | @canxiang_token ' + (config.canxiang_token ? '已填写' : '使用内置')
  + ' | @wanfeng_key/@yunmge_token/@apizero_key ' + ((config.wanfeng_key || config.yunmge_token || config.apizero_key) ? '部分已填' : '未填（用内置默认值）')
  + ' | @migu_wen_key ' + (config.migu_wen_key ? '已填写' : '使用公共默认值'))


// ==================== 自动同步检查（瓜子音乐自动更新补丁配合） ====================
const AUTO_UPDATE_MANIFESTS = [
  // 多线路并行取清单，但绝不采用“第一个返回的清单”：旧缓存可能先返回 v5.2/v5.3。
  // 必须等待所有线路返回后取版本号最高的有效清单，并只允许向更高版本更新。
  'https://fastly.jsdelivr.net/gh/JudianL/coconut-source-live@main/version.json',
  'https://testingcf.jsdelivr.net/gh/JudianL/coconut-source-live@main/version.json',
  'https://cdn.jsdelivr.net/gh/JudianL/coconut-source-live@main/version.json',
  'https://gcore.jsdelivr.net/gh/JudianL/coconut-source-live@main/version.json',
  'https://raw.githubusercontent.com/JudianL/coconut-source-live/main/version.json',
]

const getLocalScriptVersion = () => {
  const raw = (currentScriptInfo && currentScriptInfo.rawScript) || ''
  const match = /@version[ \t]+([^\r\n*]+)/.exec(raw)
  return match ? match[1].trim() : ''
}

const parseVersionParts = (version) => {
  const match = /v(\d+(?:\.\d+)*)/i.exec(String(version || ''))
  return match ? match[1].split('.').map(n => parseInt(n, 10)) : null
}

// 返回 1 表示 a 比 b 新，-1 表示更旧，0 表示相同或无法比较；
// 无法解析的版本按“相同”处理，宁可不更新也绝不降级。
const compareVersions = (a, b) => {
  const pa = parseVersionParts(a)
  const pb = parseVersionParts(b)
  if (!pa || !pb) return 0
  const len = Math.max(pa.length, pb.length)
  for (let i = 0; i < len; i++) {
    const x = pa[i] || 0
    const y = pb[i] || 0
    if (x !== y) return x > y ? 1 : -1
  }
  return 0
}

const fetchUpdateManifest = () => new Promise((resolve, reject) => {
  if (!AUTO_UPDATE_MANIFESTS.length) {
    reject(new Error('manifest unavailable'))
    return
  }
  const valid = []
  let pending = AUTO_UPDATE_MANIFESTS.length
  let finished = false
  const finishOne = (info) => {
    if (info) valid.push(info)
    pending -= 1
    if (pending > 0 || finished) return
    finished = true
    if (!valid.length) {
      reject(new Error('manifest unavailable'))
      return
    }
    valid.sort((x, y) => compareVersions(y.version, x.version))
    resolve(valid[0])
  }
  AUTO_UPDATE_MANIFESTS.forEach((base) => {
    httpFetch(base + '?t=' + Date.now(), {
      method: 'GET',
      timeout: 4500,
      headers: { 'Cache-Control': 'no-cache', Accept: 'application/json' },
    }).then((res) => {
      let info = res.body
      if (typeof info === 'string') {
        try { info = JSON.parse(info) } catch (e) { info = null }
      }
      if (!info || !info.version) {
        finishOne(null)
        return
      }
      Logger.debug('UPDATE', '线路清单 ' + base.split('/')[2] + ' -> ' + info.version)
      finishOne(info)
    }).catch(() => {
      finishOne(null)
    })
  })
})

const checkAutoUpdate = () => {
  if (!EVENT_NAMES.updateAlert) return
  const localVersion = getLocalScriptVersion()
  if (!localVersion) return
  fetchUpdateManifest().then((info) => {
    if (!info || !info.version) return
    const cmp = compareVersions(info.version, localVersion)
    if (cmp <= 0) {
      if (cmp < 0) Logger.info('UPDATE', '忽略较旧清单 ' + info.version + '（当前 ' + localVersion + '，禁止降级）')
      return
    }
    // 只使用清单中指向不可变 release 的地址；缺失时放弃本次更新，不回退可能漂移的 latest.js。
    const target = info.cdn_url || info.url
    if (!target) {
      Logger.warn('UPDATE', '清单缺少固定更新地址，已跳过：' + info.version)
      return
    }
    Logger.info('UPDATE', '发现新版 ' + info.version + '（当前 ' + localVersion + '），通知宿主自动更新')
    send(EVENT_NAMES.updateAlert, {
      log: '发现新版 ' + info.version + '，自动更新中',
      updateUrl: target,
    })
  }).catch((e) => {
    Logger.warn('UPDATE', '检查更新失败: ' + ((e && e.message) || e))
  })
}

checkAutoUpdate()
