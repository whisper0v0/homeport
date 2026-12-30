// HomePort Webshare v2.1 · HY2 优先 · Clash Verge Rev 本地覆写 · 基于 whisper0v0/homeport/flclash/homeport.js
// 规则模式，替换旧脚本。用户名必须照抄 Backbone 列表目标行（包括编号）。
// HTTP 和 SOCKS5 均无法对机场隐藏认证信息。仅使用可信节点，勿分享已填写的脚本。
const HOME = {
  server: "p.webshare.io", // 或后台显示的 Backbone Gateway IP
  port: 80, // 按后台填写，不要填 Direct 的端口
  username: "<USERNAME>",
  password: "<PASSWORD>",
};
const PROTOCOL = "http"; // 或 "socks5"，均为 TCP
// 推荐 ["你的 Hysteria2 节点全名", "你的 VLESS 节点全名"]，第一项优先。
// 留空且订阅内同时有两种节点时，优先 HY2，探测失败时使用 VLESS。自动建立两个手选组，各取首项或客户端记忆项。
// 自动探测会用到两个组。若只信任指定节点，请在启用前填好 RELAYS。
const RELAYS = [];
const LIGHT = false; // true 只保留核心域名及部分 AI 应用，其他流量恢复订阅分流
const CHECK_URL = "https://www.gstatic.com/generate_204"; // 须返回 204
const INTERVAL = 60; // 每条链每分钟一次，手机可改为 120
const CORE = [
  "claude.ai","claude.com","clau.de","anthropic.com","claudeusercontent.com",
  "claudemcpcontent.com","claude.app","claude.site","claude.dev","anthropic.auth0.com",
  "openai.com","chatgpt.com","chat.com","oaistatic.com","oaiusercontent.com","sora.com",
  "google.com","googleapis.com","gstatic.com","googleusercontent.com","ai.google.dev",
  "chatgpt.livekit.cloud","turn.livekit.cloud","openai-api.arkoselabs.com",
  "client-api.arkoselabs.com","oaistatsig.com","openaiapi-site.azureedge.net",
  "claudemcpclient.com","claude.new","claudeacademy.com",
  "recaptcha.net","challenges.cloudflare.com","hcaptcha.com","ipinfo.io","webshare.io","ping0.cc",
];

const SUFFIX = [
  // Claude / Anthropic
  "claude.ai", "claude.com", "clau.de", "anthropic.com",
  "claudeusercontent.com", "claudemcpcontent.com", "modelcontextprotocol.io",
  "claude.app", "intercomassets.com", "intercom-messenger.com", "us5.datadoghq.com",
  "browser-intake-us5-datadoghq.com", "r.stripe.com", "us.sentry.io", "fcmtoken.googleapis.com",
  "claudemcpclient.com", "servd-anthropic-website.b-cdn.net", "anthropic.auth0.com",
  "anthropic-com.ghost.io", "anthropic.com.cdn.cloudflare.net", "claude.dev", "claude.site",
  "claudeacademy.com", "claude.new", "ant.dev", "anthropic.team", "antspace.dev",
  "chatbotclaude.com", "claudepages.dev", "claudestudio.com", "yoti.com", "statsigapi.net",
  "openai.com", "chatgpt.com", "chat.com", "sora.com", "openai.org", "oaistatic.com", "oaiusercontent.com", "oaistatsig.com", "chatgpt.site", "crixet.com", "chatgpt.livekit.cloud", "turn.livekit.cloud", "client-api.arkoselabs.com", "openai-api.arkoselabs.com", "openai.com.cdn.cloudflare.net",
  "muse.ai", "meta.ai", "metaaiusercontent.com", "metademolab.com", "llama.com",
  "tiktok.com", "tiktokv.com", "tiktokcdn.com", "byteoversea.com", "musical.ly", "ibytedtos.com", "ipstatp.com", "ttwstatic.com", "tiktokcdn-us.com", "tiktokv.us", "tik-tokapi.com", "tiktokd.net", "tiktokd.org", "tiktokmusic.app", "muscdn.com", "ibyteimg.com", "isnssdk.com", "snssdk.com", "sgpstatp.com", "bytedapm.com", "byteintlapi.com", "ttwebview.com",
  "x.com", "twitter.com", "twimg.com", "t.co",
  "instagram.com", "cdninstagram.com", "facebook.com", "fbcdn.net", "fb.com", "messenger.com", "threads.net", "fb.me", "facebook.net", "fbcdn.com", "instagr.am", "igcdn.com", "cms-twdigitalassets.com",
  "gemini.google.com", "aistudio.google.com", "generativelanguage.googleapis.com", "ai.google.dev", "notebooklm.google.com",
  "grok.com", "x.ai", "perplexity.ai", "poe.com", "character.ai", "copilot.microsoft.com", "bing.com", "perplexity.com", "pplx.ai", "poecdn.net", "copilot.com", "githubcopilot.com", "cursor.com", "cursor.sh", "midjourney.com", "suno.com", "suno.ai", "huggingface.co", "mistral.ai", "cohere.com", "groq.com", "deepmind.google", "generativeai.google", "ai.meta.com", "searchgpt.com",
  // Reddit / Discord / PayPal / 流媒体 / 电商 / 社交
  "reddit.com", "redd.it", "redditstatic.com", "redditmedia.com",
  "discord.com", "discordapp.com", "discord.gg", "discord.media", "discordcdn.com",
  "paypal.com", "paypalobjects.com",
  "netflix.com", "nflxvideo.net", "nflximg.net", "nflxext.com", "nflxso.net",
  "disneyplus.com", "dssott.com", "bamgrid.com",
  "amazon.com", "media-amazon.com", "ssl-images-amazon.com",
  "ebay.com", "ebayimg.com", "ebaystatic.com",
  "steampowered.com", "steamcommunity.com", "steamstatic.com", "steamusercontent.com",
  "spotify.com", "scdn.co", "spotifycdn.com",
  "linkedin.com", "licdn.com",
  "whatsapp.com", "whatsapp.net",
  "telegram.org", "t.me",
  // 监控 / 风控 / 验证 / 支付
  "sentry.io", "datadoghq.com", "growthbook.io", "usefathom.com", "segment.io",
  "siftscience.com", "hcaptcha.com", "challenges.cloudflare.com",
  "intercom.io", "intercomcdn.com",
  "stripe.com", "stripe.network", "stripecdn.com", "withpersona.com",
  // Google（含 Gmail、Google Pay）
  "google.com", "googleapis.com", "gstatic.com", "googleusercontent.com",
  "gmail.com", "recaptcha.net",
  // 出口 IP 检测
  "webshare.io", "ipinfo.io", "ping0.cc",
];

const KEYWORD = ["anthropic", "claude", "browser-intake", "openai", "chatgpt", "muse", "tiktok", "instagram", "facebook", "twitter", "twimg", "fbcdn", "gemini", "grok", "perplexity", "reddit", "discord", "paypal", "netflix", "spotify", "linkedin", "whatsapp", "telegram"];

const PROCESS = [
  "com.anthropic.claude",                 // Claude 安卓 App
  "com.facebook.aura", // Muse 安卓 App
  "com.zhiliaoapp.musically", // TikTok 安卓 App
  "com.twitter.android", // X 安卓 App
  "com.instagram.android", // Instagram 安卓 App
  "com.facebook.katana", // Facebook 安卓 App
  "com.google.android.apps.bard", // Gemini 安卓 App
  "com.android.vending",                  // Google Play
  "com.google.android.apps.walletnfcrel", // Google Wallet
  "com.reddit.frontpage", // Reddit 论坛安卓 App
  "com.discord", // Discord 聊天安卓 App
  "com.paypal.android.p2pmobile", // PayPal 支付安卓 App
  "com.netflix.mediaclient", // Netflix 流媒体安卓 App
  "com.disney.disneyplus", // Disney+ 流媒体安卓 App
  "com.amazon.mShop.android.shopping", // Amazon 购物安卓 App
  "com.ebay.mobile", // eBay 电商安卓 App
  "com.spotify.music", // Spotify 音乐安卓 App
  "com.linkedin.android", // LinkedIn 领英安卓 App
  "com.whatsapp", // WhatsApp 聊天安卓 App
  "org.telegram.messenger", // Telegram 聊天安卓 App
];

function main(config, profileName) {
  if (!["http","socks5"].includes(PROTOCOL)) throw new Error("PROTOCOL 仅支持 http 或 socks5");
  if (!/^.+-[1-9][0-9]*$/.test(HOME.username) || /-rotate$/i.test(HOME.username) ||
      !HOME.password || HOME.password === "<PASSWORD>") {
    throw new Error("请照抄 Webshare Backbone 固定行的完整用户名（带数字编号）和密码");
  }
  if (!HOME.server || /[\s\/<>]/.test(HOME.server) ||
      !Number.isInteger(HOME.port) || HOME.port < 1 || HOME.port > 65535) {
    throw new Error("请先填写 HOME 主机、端口和认证信息");
  }
  const proxies = config.proxies || [];
  const groups = config["proxy-groups"] || [];
  const rules = config.rules || [];
  const hop = "HP 跳板";
  const auto = "HP 自动容灾";
  const exit = "HP 住宅出口";
  const prefix = "HP 住宅路径 ";
  const reserved = /^(HP 跳板( |$)|HP 自动容灾$|HP 住宅出口$|HP 住宅路径 |🏠住宅出口-勿选$)/;
  if (proxies.concat(groups).some(p => reserved.test(p.name))) {
    throw new Error("发现同名组或旧版住宅出口，请只在原始订阅上运行一次");
  }
  const excluded = "住宅出口|HP 住宅路径 |到期|过期|剩余|官网|网址|失联|故障|重置|套餐|[Ee]xpire|[Tt]raffic|[Rr]eset|^(DIRECT|REJECT|COMPATIBLE|PASS)$";
  const validHop = p => !/^(direct|reject|dns|pass|compatible)$/i.test(p.type)
    && !p["dialer-proxy"] && !new RegExp(excluded).test(p.name);
  const relays = Array.from(new Set(RELAYS));
  const added = [];
  if (!relays.length) {
    const available = proxies.filter(validHop);
    const names = available.map(p => p.name);
    const byType = t => available.filter(p => t.test(p.type)).map(p => p.name);
    const vless = byType(/^vless$/i);
    const hy2 = byType(/^(hysteria2|hy2)$/i);
    const providers = Object.keys(config["proxy-providers"] || {});
    if (!names.length && !providers.length) throw new Error("未找到可用的机场节点或订阅提供者");
    if (vless.length && hy2.length) {
      for (const pair of [["HY2", hy2], ["VLESS", vless]]) {
        const name = hop + " " + pair[0];
        added.push({name, type: "select", proxies: pair[1]});
        relays.push(name);
      }
    } else {
      const group = {name: hop, type: "select", "exclude-filter": excluded};
      if (names.length) group.proxies = names;
      if (providers.length) group.use = providers;
      added.push(group);
      relays.push(hop);
    }
  } else {
    for (const name of relays) {
      if (!proxies.some(p => p.name === name && validHop(p))) {
        throw new Error("跳板必须是订阅内独立节点，请核对名称或清空 RELAYS：" + name);
      }
    }
  }
  const paths = relays.map((relay, i) => ({
    name: prefix + (i + 1), type: PROTOCOL, ...HOME, udp: false, "dialer-proxy": relay,
  }));
  const choices = paths.map(p => p.name);
  if (paths.length > 1) {
    added.push({name: auto, type: "fallback", proxies: choices.slice(),
      url: CHECK_URL, "expected-status": "204", interval: INTERVAL, timeout: 8000,
      "max-failed-times": 2, "disable-udp": true, lazy: false});
    choices.unshift(auto);
  }
  added.push({name: exit, type: "select", proxies: choices, "disable-udp": true});
  // 防止机场自动收集本脚本创建的住宅节点，保留原有过滤条件。
  for (const g of groups) {
    if (g["include-all"] || g["include-all-proxies"]) {
      g["exclude-filter"] = [g["exclude-filter"], "^HP 住宅路径 "].filter(Boolean).join("|");
    }
  }
  const front = [];
  // ===== 防 WebRTC 泄漏（拦截版）开始 =====
  // 作用：网页会用 STUN 探测绕过代理问出你的真实 IP（规则模式下国内 STUN 服务器会被判直连）。
  //       下面 4 条赶在订阅规则前面，把 STUN 探测端口和域名静默丢弃，真实 IP 就漏不出去。
  // 影响：只影响网页版语音/视频通话（如 Discord 网页版、Google Meet）；软件版通话、普通上网不受影响。
  // 不想要了：把下面 4 行 front.push 全部注释掉（每行行首加 //），或把这一整段删掉即可。
  front.push("AND,((NETWORK,UDP),(DST-PORT,3478)),REJECT-DROP");
  front.push("AND,((NETWORK,UDP),(DST-PORT,5349)),REJECT-DROP");
  front.push("AND,((NETWORK,UDP),(DST-PORT,19302-19309)),REJECT-DROP");
  front.push("DOMAIN-KEYWORD,stun,REJECT-DROP");
  // ===== 防 WebRTC 泄漏（拦截版）结束 =====
  function route(condition, extra) {
    const suffix = extra || "";
    // Webshare 两种协议均不承载 UDP。阻止 UDP 从后续订阅规则绕出，包括 QUIC。
    front.push("AND,((NETWORK,UDP),(" + condition + suffix + ")),REJECT");
    front.push(condition + "," + exit + suffix);
  }
  // 合并已被上级后缀覆盖的条目，减少逐条匹配。
  const domains = new Set(LIGHT ? CORE : SUFFIX.concat(CORE));
  for (const d of domains) {
    const parts = d.split(".");
    if (!parts.some((_, i) => i > 0 && domains.has(parts.slice(i).join(".")))) {
      route("DOMAIN-SUFFIX," + d);
    }
  }
  route("PROCESS-NAME,com.openai.chatgpt");
  if (LIGHT) {
    route("PROCESS-NAME,com.anthropic.claude");
    route("PROCESS-NAME,com.google.android.apps.bard");
  }
  if (!LIGHT) {
    for (const k of KEYWORD) route("DOMAIN-KEYWORD," + k);
    route("IP-CIDR,160.79.104.0/21", ",no-resolve");
    route("IP-ASN,399358", ",no-resolve");
    for (const p of PROCESS) route("PROCESS-NAME," + p);
    // 保留旧版对已知 IPv6 地址的限制，避免无域名连接改走其他出口。
    front.unshift("IP-CIDR6,2607:6bc0::/48,REJECT,no-resolve",
                  "IP-CIDR6,2607:6bc0:11::/48,REJECT,no-resolve");
  }
  config.proxies = proxies.concat(paths);
  config["proxy-groups"] = groups.concat(added);
  config.rules = front.concat(rules);
  return config;
}
