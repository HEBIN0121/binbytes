/* =========================================================
   BIN 工具箱 · Vue 3 应用逻辑
   页面结构在 index.html，样式在 css/style.css
   ========================================================= */

const TOOL_DATA = {
  "categories": [
    {
      "id": "development",
      "icon": "💻",
      "title": "开发工具",
      "desc": "程序开发相关的实用工具",
      "tools": [
        {
          "icon": "📋",
          "name": "JSON格式化",
          "desc": "JSON代码格式化工具",
          "url": "https://jsonlint.com/"
        },
        {
          "icon": "🔍",
          "name": "正则表达式",
          "desc": "正则表达式测试工具",
          "url": "https://regex101.com/"
        },
        {
          "icon": "🔄",
          "name": "Base64编码",
          "desc": "Base64编解码工具",
          "url": "https://www.bejson.com/"
        },
        {
          "icon": "🌐",
          "name": "HTML格式化",
          "desc": "HTML代码格式化",
          "url": "https://tool.lu/html/"
        }
      ]
    },
    {
      "id": "design",
      "icon": "🎨",
      "title": "设计工具",
      "desc": "图像和设计相关的工具",
      "tools": [
        {
          "icon": "🖼️",
          "name": "背景移除",
          "desc": "AI智能抠图工具",
          "url": "https://www.remove.bg/"
        },
        {
          "icon": "🎨",
          "name": "Canva设计",
          "desc": "在线设计平台",
          "url": "https://www.canva.com/"
        },
        {
          "icon": "🖌️",
          "name": "Photopea",
          "desc": "在线PS工具",
          "url": "https://www.photopea.com/"
        },
        {
          "icon": "🌈",
          "name": "配色方案",
          "desc": "色彩搭配工具",
          "url": "https://coolors.co/"
        }
      ]
    },
    {
      "id": "conversion",
      "icon": "🔄",
      "title": "转换工具",
      "desc": "各种格式转换工具",
      "tools": [
        {
          "icon": "📄",
          "name": "格式转换",
          "desc": "文件格式转换",
          "url": "https://www.online-convert.com/"
        },
        {
          "icon": "🎵",
          "name": "音频转换",
          "desc": "音频格式转换",
          "url": "https://convertio.co/"
        },
        {
          "icon": "🎬",
          "name": "视频转换",
          "desc": "视频格式转换",
          "url": "https://www.freeconvert.com/"
        },
        {
          "icon": "☁️",
          "name": "云端转换",
          "desc": "在线文件转换",
          "url": "https://cloudconvert.com/"
        }
      ]
    },
    {
      "id": "text",
      "icon": "📝",
      "title": "文本工具",
      "desc": "文本处理和编辑工具",
      "tools": [
        {
          "icon": "📝",
          "name": "Markdown编辑器",
          "desc": "Markdown文本编辑",
          "url": "https://www.typora.io/"
        },
        {
          "icon": "✍️",
          "name": "语法检查",
          "desc": "英文语法检查工具",
          "url": "https://www.grammarly.com/"
        },
        {
          "icon": "🌍",
          "name": "在线翻译",
          "desc": "多语言翻译工具",
          "url": "https://translate.google.com/"
        },
        {
          "icon": "📊",
          "name": "文本对比",
          "desc": "文本差异对比工具",
          "url": "https://www.text-compare.com/"
        }
      ]
    },
    {
      "id": "image",
      "icon": "⚙️",
      "title": "系统工具",
      "desc": "系统和网络相关工具",
      "tools": [
        {
          "icon": "🚀",
          "name": "网速测试",
          "desc": "网络速度测试工具",
          "url": "https://www.speedtest.net/"
        },
        {
          "icon": "🏓",
          "name": "Ping测试",
          "desc": "网络连通性测试",
          "url": "https://ping.pe/"
        },
        {
          "icon": "🌐",
          "name": "IP查询",
          "desc": "IP地址查询工具",
          "url": "https://www.whatismyipaddress.com/"
        },
        {
          "icon": "⏰",
          "name": "时间查询",
          "desc": "世界时间查询工具",
          "url": "https://www.timeanddate.com/"
        }
      ]
    },
    {
      "id": "study",
      "icon": "📚",
      "title": "学习工具",
      "desc": "教育和学习相关工具",
      "tools": [
        {
          "icon": "🎓",
          "name": "可汗学院",
          "desc": "免费在线教育平台",
          "url": "https://www.khanacademy.org/"
        },
        {
          "icon": "📖",
          "name": "Coursera",
          "desc": "在线课程学习平台",
          "url": "https://www.coursera.org/"
        },
        {
          "icon": "💻",
          "name": "GitHub",
          "desc": "代码托管和学习平台",
          "url": "https://github.com/"
        },
        {
          "icon": "❓",
          "name": "Stack Overflow",
          "desc": "编程问答社区",
          "url": "https://stackoverflow.com/"
        },
        {
          "icon": "🎯",
          "name": "软件设计师学习路线",
          "desc": "B站整合路线",
          "url": "https://www.bilibili.com/opus/704090344185135144"
        },
        {
          "icon": "🎥",
          "name": "课程配套知识库",
          "desc": "B站课程讲解",
          "url": "https://www.bilibili.com/video/BV1xYNReqEpM?spm_id_from=333.788.player.switch&vd_source=5788e4ad5c1a98c6d9fa1d41c7d41c74&p=2"
        },
        {
          "icon": "📘",
          "name": "数模电及射频基础",
          "desc": "飞书知识库",
          "url": "https://gcn8bwuzh44d.feishu.cn/wiki/BfoFwCYZciISdHkAgiWcDwQgnnd"
        },
        {
          "icon": "🔌",
          "name": "TI 电源管理课程",
          "desc": "官方视频培训",
          "url": "https://edu.21ic.com/video/1579"
        },
        {
          "icon": "📖",
          "name": "嵌入式单片机通关",
          "desc": "语雀知识库",
          "url": "https://www.yuque.com/embheima/mcu"
        },
        {
          "icon": "📂",
          "name": "飞书云文档",
          "desc": "个人云端资料库",
          "url": "https://fcn7nd0w43nt.feishu.cn/drive/home/"
        },
        {
          "icon": "🛡️",
          "name": "中国可用免费VPN",
          "desc": "VPNAcademy 指南",
          "url": "https://vpnacademy.com/zh/best-free-vpn-for-china/"
        },
        {
          "icon": "🤖",
          "name": "Claude Code 共享",
          "desc": "AI 编程助手平台",
          "url": "https://www.aicodemirror.com/register?invitecode=UEWI87"
        },
        {
          "icon": "💼",
          "name": "牛客网",
          "desc": "求职刷题与面经",
          "url": "https://www.nowcoder.com/"
        },
        {
          "icon": "🧭",
          "name": "Gitee",
          "desc": "国产代码托管",
          "url": "https://gitee.com/"
        },
        {
          "icon": "📦",
          "name": "Gitee 项目",
          "desc": "new-hand 仓库",
          "url": "https://gitee.com/helloBytes/new-hand"
        },
        {
          "icon": "📚",
          "name": "TLIAS 学习中心",
          "desc": "在线课程平台",
          "url": "https://tsp.boxuegu.com/#/Index"
        }
      ]
    },
    {
      "id": "api",
      "icon": "🧩",
      "title": "API 接口",
      "desc": "天气与AI相关常用开放接口",
      "tools": [
        {
          "icon": "☁️",
          "name": "天气API",
          "desc": "实况/未来预报接口",
          "url": "https://www.tianqiapi.com/index/doc"
        },
        {
          "icon": "🌦️",
          "name": "中国气象局API",
          "desc": "免费天气接口",
          "url": "https://api.aa1.cn/doc/tqyb.html"
        },
        {
          "icon": "🗺️",
          "name": "高德天气API",
          "desc": "Web 服务文档",
          "url": "https://lbs.amap.com/api/webservice/guide/api/weatherinfo"
        },
        {
          "icon": "🔑",
          "name": "高德控制台",
          "desc": "Key管理与应用",
          "url": "https://console.amap.com/dev/key/app"
        },
        {
          "icon": "🧠",
          "name": "有道智云",
          "desc": "AI开放平台",
          "url": "https://ai.youdao.com/"
        }
      ]
    },
    {
      "id": "embedded",
      "icon": "🔧",
      "title": "嵌入式开发",
      "desc": "嵌入式资料与练习入口",
      "tools": [
        {
          "icon": "📚",
          "name": "C 标准库标头",
          "desc": "cppreference 中文",
          "url": "https://zh.cppreference.com/w/c/header"
        },
        {
          "icon": "📗",
          "name": "嵌入式 Linux 入门",
          "desc": "文件系统/权限管理",
          "url": "https://blog.csdn.net/weixin_42328389/article/details/125538384"
        },
        {
          "icon": "🧩",
          "name": "CodeTop",
          "desc": "面试题目复盘",
          "url": "https://codetop.cc/home"
        },
        {
          "icon": "🧠",
          "name": "LeetCode",
          "desc": "算法练习平台",
          "url": "https://leetcode.cn/"
        },
        {
          "icon": "🏫",
          "name": "课堂派",
          "desc": "互动课堂与资料",
          "url": "https://www.ketangpai.cn/#/resource_detail?courseid=MDAwMDAwMDAwMLOcpZSH381ohdtyoQ&id=MDAwMDAwMDAwMLOGx9yIuadrhricoQ&courserole=0&type=2"
        },
        {
          "icon": "🛒",
          "name": "立创商城",
          "desc": "电子元器件采购",
          "url": "https://www.szlcsc.com/?href=lceda-home&lcsc_vid=T1laUlcEFllcVwZRTgUNUVUAEQUPX1VVR1VbBQEAFVcxVlNVTlhYUV1RQFdZXztW"
        },
        {
          "icon": "📖",
          "name": "百问网嵌入式Wiki",
          "desc": "资料与教程",
          "url": "http://wiki.100ask.org/Mainpage#.E6.97.A7.E6.8C.87.E5.BC.95"
        }
      ]
    },
    {
      "id": "tools-collection",
      "icon": "🧰",
      "title": "在线工具收藏",
      "desc": "高频在线工具与开发者入口",
      "tools": [
        {
          "icon": "📄",
          "name": "PDF24",
          "desc": "PDF 全家桶",
          "url": "https://tools.pdf24.org/zh/all-tools"
        },
        {
          "icon": "🗜️",
          "name": "Smallpdf",
          "desc": "PDF 转换压缩",
          "url": "https://www.smallpdf.com.cn/zh-cn/"
        },
        {
          "icon": "🎯",
          "name": "iconfont",
          "desc": "阿里矢量图标库",
          "url": "https://www.iconfont.cn/"
        },
        {
          "icon": "🧱",
          "name": "IconPark",
          "desc": "字节图标库",
          "url": "https://iconpark.oceanengine.com/home"
        },
        {
          "icon": "🗺️",
          "name": "ioDraw",
          "desc": "在线绘图",
          "url": "https://www.iodraw.com/diagram/"
        },
        {
          "icon": "📦",
          "name": "Wormhole",
          "desc": "端到端文件传输",
          "url": "https://wormhole.app/nOYBR#QEjXztjHJvkSPX5lsyhsVg"
        },
        {
          "icon": "✨",
          "name": "MiniMax",
          "desc": "智能体与模型平台",
          "url": "https://www.minimaxi.com/"
        },
        {
          "icon": "🧰",
          "name": "工具狗",
          "desc": "在线工具大全",
          "url": "https://www.gongjugou.com/"
        },
        {
          "icon": "💬",
          "name": "微信开发者平台",
          "desc": "小程序/公众号控制台",
          "url": "https://developers.weixin.qq.com/platform/login?path=https%3A%2F%2Fdevelopers.weixin.qq.com%2Fconsole%2F%3FcsrfRand%3D2070828332&timeout=1"
        },
        {
          "icon": "📕",
          "name": "搬书匠",
          "desc": "电子书下载",
          "url": "http://www.banshujiang.cn/"
        },
        {
          "icon": "🛠️",
          "name": "iFixit",
          "desc": "免费维修手册",
          "url": "https://zh.ifixit.com/"
        },
        {
          "icon": "🔢",
          "name": "在线进制转换",
          "desc": "HEX/DEC/ASCII",
          "url": "https://www.sojson.com/hexconvert.html"
        },
        {
          "icon": "🎨",
          "name": "中国传统颜色",
          "desc": "配色参考",
          "url": "http://www.2kil.com/"
        },
        {
          "icon": "🧩",
          "name": "IDEA 激活",
          "desc": "产品专属激活码",
          "url": "http://jets.idejihuo.com/"
        },
        {
          "icon": "⬇️",
          "name": "百度文库下载",
          "desc": "直链解析入口",
          "url": "http://www.mmhtml.com/d/?url=http://wenku.baidu.com/view/871644de4a35eefdc8d376eeaeaad1f347931192?aggId=693f7717e1bd960590c69ec3d5bbfd0a7856d55c"
        },
        {
          "icon": "📈",
          "name": "ProcessOn",
          "desc": "在线流程图",
          "url": "https://www.processon.com/diagraming/62ea22281efad407908a0e84"
        },
        {
          "icon": "🧷",
          "name": "油小猴",
          "desc": "网盘直链助手",
          "url": "https://www.youxiaohou.com/install.html#%F0%9F%93%96-%E4%BD%BF%E7%94%A8%E6%95%99%E7%A8%8B"
        },
        {
          "icon": "🧪",
          "name": "Socket",
          "desc": "供应链安全扫描",
          "url": "https://socket.dev/"
        },
        {
          "icon": "🎮",
          "name": "单机游戏仓库",
          "desc": "游戏下载社区",
          "url": "https://xdwlyx.com.cn/index.php?"
        },
        {
          "icon": "🧩",
          "name": "JetBrains 激活",
          "desc": "专属激活码",
          "url": "http://jet.idejihuo.com/v2/"
        },
        {
          "icon": "🔄",
          "name": "HTML → MD",
          "desc": "Markdown 转换",
          "url": "https://htmltomd.com/"
        },
        {
          "icon": "🎬",
          "name": "Viggle AI",
          "desc": "角色动捕生成",
          "url": "https://viggle.ai/app/mix"
        },
        {
          "icon": "🧠",
          "name": "MiniMax AI",
          "desc": "通用大模型",
          "url": "https://www.minimax.io/"
        },
        {
          "icon": "🎭",
          "name": "EMO AI",
          "desc": "多模态工具",
          "url": "https://www.e-m-o.ai/"
        },
        {
          "icon": "💿",
          "name": "MSDN 我告诉你",
          "desc": "系统镜像下载",
          "url": "https://msdn.itellyou.cn/"
        },
        {
          "icon": "🧩",
          "name": "Vue.js",
          "desc": "前端框架",
          "url": "https://cn.vuejs.org/"
        },
        {
          "icon": "📢",
          "name": "uni-AD 广告联盟",
          "desc": "使用指南",
          "url": "https://ask.dcloud.net.cn/article/id-36769"
        },
        {
          "icon": "🗂️",
          "name": "修改 hosts 教程",
          "desc": "位置与方法",
          "url": "https://blog.csdn.net/qq_46263813/article/details/140807819"
        },
        {
          "icon": "🚀",
          "name": "一元机场（GitHub）",
          "desc": "地址集合",
          "url": "https://github.com/yiyuanjichang/dizhi"
        },
        {
          "icon": "🌐",
          "name": "一元机场",
          "desc": "面板入口",
          "url": "https://xn--1-q07a56pdss.com/#/dashboard"
        },
        {
          "icon": "🪟",
          "name": "Winlator Releases",
          "desc": "Android 运行 Windows",
          "url": "https://github.com/brunodev85/winlator/releases"
        },
        {
          "icon": "📚",
          "name": "FMHY 索引",
          "desc": "Free Media 大全",
          "url": "https://fmhy.igiven.com/"
        },
        {
          "icon": "🧰",
          "name": "阿川工具库",
          "desc": "全能资源导航",
          "url": "https://www.aiachuan.com/"
        },
        {
          "icon": "📱",
          "name": "Proton VPN Mod",
          "desc": "Android 教程",
          "url": "https://apkpure.com/ru/howto/how-to-download-proton-vpn-mod-on-android"
        },
        {
          "icon": "🎵",
          "name": "酷我音乐 VIP",
          "desc": "安卓去广告版",
          "url": "https://www.4fb.cn/soft/app/182.html"
        },
        {
          "icon": "🕹️",
          "name": "GameBox",
          "desc": "在线小游戏盒",
          "url": "https://gamebox.heheda.top/"
        },
        {
          "icon": "📊",
          "name": "MobService",
          "desc": "开发者后台",
          "url": "https://new.dashboard.mob.com/#/summary"
        },
        {
          "icon": "💽",
          "name": "MSDN 原版软件",
          "desc": "原版镜像",
          "url": "https://next.itellyou.cn/Original/"
        },
        {
          "icon": "🔑",
          "name": "ClaudeYY",
          "desc": "API Tokens",
          "url": "https://www.claudeyy.com/dashboard/api-tokens"
        },
        {
          "icon": "✉️",
          "name": "Temp Mail",
          "desc": "匿名临时邮箱",
          "url": "https://temp-mail.org/zh/view/68cd1ae656e0750014ba2c33"
        },
        {
          "icon": "📬",
          "name": "Temporam",
          "desc": "一次性邮箱",
          "url": "https://www.temporam.com/zh"
        },
        {
          "icon": "⭐",
          "name": "Cursor 免费方案",
          "desc": "知乎教程",
          "url": "https://zhuanlan.zhihu.com/p/1900191384771761016"
        },
        {
          "icon": "☁️",
          "name": "VMware Ubuntu 配置",
          "desc": "腾讯云开发者",
          "url": "https://cloud.tencent.com/developer/article/2504290?policyId=1003"
        },
        {
          "icon": "📘",
          "name": "VitePress",
          "desc": "快速开始",
          "url": "https://vitepress.dev/zh/guide/getting-started"
        },
        {
          "icon": "🎨",
          "name": "VitePress 美化",
          "desc": "文档站美化指南",
          "url": "https://docs.bugdesigner.cn/docs/Tutorial/vitepress.html#%E7%BE%8E%E5%8C%96%E6%96%87%E7%AB%A0%E9%A1%B5"
        },
        {
          "icon": "🖱️",
          "name": "鼠标指针下载",
          "desc": "致美化",
          "url": "https://zhutix.com/tag/cursors/page/3"
        },
        {
          "icon": "🎼",
          "name": "音乐岛打包下载",
          "desc": "无损MP3",
          "url": "https://www.1mp3.top/mlist/12.html"
        },
        {
          "icon": "🧩",
          "name": "视频修复工具",
          "desc": "修复损坏 MP4/MOV",
          "url": "https://repair.cleverfiles.com/zh/14c40420-d02e-42fd-939d-c4826021d5ac"
        }
      ]
    },
    {
      "id": "entertainment",
      "icon": "🎬",
      "title": "影视娱乐",
      "desc": "在线影视观看和资源下载",
      "groups": [
        {
          "id": "online",
          "label": "在线看",
          "items": [
            {
              "icon": "茶",
              "name": "茶杯狐",
              "desc": "以海外影视资源为主，高清免费在线观看",
              "url": "https://www.cupfox.ai/",
              "gradient": "linear-gradient(45deg, #4285f4, #34a853)"
            },
            {
              "icon": "努",
              "name": "努努影院",
              "desc": "免费在线影院，高清流畅播放",
              "url": "https://nnyy.la/",
              "gradient": "linear-gradient(45deg, #ff6b9d, #ff8fab)"
            },
            {
              "icon": "▶",
              "name": "猴影工坊",
              "desc": "免费在线电影大全，资源丰富",
              "url": "https://monkey-flix.com/",
              "gradient": "linear-gradient(45deg, #333, #ffd700)"
            },
            {
              "icon": "💧",
              "name": "嘀嗒影视",
              "desc": "超清秒播体验，无广告干扰",
              "url": "https://www.didahd.pro/",
              "gradient": "linear-gradient(45deg, #00bcd4, #0097a7)"
            },
            {
              "icon": "🐱",
              "name": "影猫の仓库",
              "desc": "免费实用的影视资源库",
              "url": "https://www.ymck.pro/",
              "gradient": "linear-gradient(45deg, #ff9800, #ff5722)"
            },
            {
              "icon": "Q",
              "name": "3Q影视",
              "desc": "高清、无广、更新快",
              "url": "https://qqqys.com/",
              "gradient": "linear-gradient(45deg, #e91e63, #c2185b)"
            },
            {
              "icon": "HD",
              "name": "HDmoli",
              "desc": "以海外影视在线观看为主",
              "url": "https://www.hdmoli.pro/",
              "gradient": "linear-gradient(45deg, #f44336, #d32f2f)"
            },
            {
              "icon": "👁️",
              "name": "注视影视",
              "desc": "海外影视剧、国内热播剧",
              "url": "https://gaze.run/",
              "gradient": "linear-gradient(45deg, #9c27b0, #673ab7)"
            },
            {
              "icon": "NO",
              "name": "No视频",
              "desc": "主打海外影视剧资源",
              "url": "https://www.novipnoad.cc/",
              "gradient": "linear-gradient(45deg, #333, #666)"
            },
            {
              "icon": "🐺",
              "name": "真狼影视",
              "desc": "免费观看全网影视资源",
              "url": "https://www.zhenlang.cc/",
              "gradient": "linear-gradient(45deg, #4caf50, #2e7d32)"
            },
            {
              "icon": "🐤",
              "name": "西瓜影院",
              "desc": "可免费在线观看全网影视",
              "url": "https://sszzyy.com/",
              "gradient": "linear-gradient(45deg, #ffeb3b, #ffc107)"
            },
            {
              "icon": "🎬",
              "name": "影视工厂",
              "desc": "免费观看全网影视资源",
              "url": "http://2.ysgc.top/",
              "gradient": "linear-gradient(45deg, #795548, #5d4037)"
            },
            {
              "icon": "▶",
              "name": "修罗影视",
              "desc": "原哔嘀影视，内容丰富",
              "url": "https://xl01.com.de/",
              "gradient": "linear-gradient(45deg, #2196f3, #1976d2)"
            },
            {
              "icon": "🏠",
              "name": "在线之家",
              "desc": "海外资源为主的老牌站点",
              "url": "https://www.zxzjys.com/",
              "gradient": "linear-gradient(45deg, #ff5722, #d84315)"
            },
            {
              "icon": "⭐",
              "name": "厂长资源",
              "desc": "高清、秒播不卡顿",
              "url": "https://www.czzymovie.com/",
              "gradient": "linear-gradient(45deg, #ff9800, #f57c00)"
            },
            {
              "icon": "🌸",
              "name": "泰小圈",
              "desc": "专注泰剧的在线追剧平台",
              "url": "https://txquu.com/",
              "gradient": "linear-gradient(45deg, #8bc34a, #689f38)"
            },
            {
              "icon": "L",
              "name": "LibreTV",
              "desc": "免费在线视频搜索引擎",
              "url": "https://libretv.liumingye.cn/",
              "gradient": "linear-gradient(45deg, #333, #000)"
            },
            {
              "icon": "Hx",
              "name": "Hexa",
              "desc": "Movies/TV/Anime 聚合播放器，支持Watch Party",
              "url": "https://hexa.watch/",
              "gradient": "linear-gradient(45deg, #6a11cb, #2575fc)"
            },
            {
              "icon": "FH",
              "name": "FMHY 影视索引指南",
              "desc": "影视/动漫在线在线看与下载的大型索引与指南",
              "url": "https://fmhy.igiven.com/videopiracyguide",
              "gradient": "linear-gradient(45deg, #0ea5e9, #10b981)"
            }
          ]
        },
        {
          "id": "download",
          "label": "下载",
          "items": [
            {
              "icon": "🦅",
              "name": "迅雷电影天堂",
              "desc": "专业的老牌电影下载站",
              "url": "https://www.xl720.com/",
              "gradient": "linear-gradient(45deg, #1976d2, #0d47a1)"
            },
            {
              "icon": "8",
              "name": "85电影网",
              "desc": "分享高清电影资源",
              "url": "https://www.85128.net/",
              "gradient": "linear-gradient(45deg, #4caf50, #2e7d32)"
            },
            {
              "icon": "S",
              "name": "SeedHub",
              "desc": "专注分享BT种子资源",
              "url": "https://www.seedhub.cc/",
              "gradient": "linear-gradient(45deg, #4caf50, #2e7d32)"
            },
            {
              "icon": "M",
              "name": "美剧粉",
              "desc": "专业的美剧资源站",
              "url": "https://www.mjf2020.com/",
              "gradient": "linear-gradient(45deg, #1976d2, #0d47a1)"
            },
            {
              "icon": "🐼",
              "name": "磁力熊",
              "desc": "界面简洁的磁力搜索",
              "url": "https://www.cilixiong.org/",
              "gradient": "linear-gradient(45deg, #333, #666)"
            },
            {
              "icon": "🌊",
              "name": "人人影视",
              "desc": "提供4K、1080P高清资源",
              "url": "https://yyets.click/search",
              "gradient": "linear-gradient(45deg, #2196f3, #ffeb3b)"
            },
            {
              "icon": "📺",
              "name": "老电影天堂",
              "desc": "提供迅雷下载链接",
              "url": "https://www.ldysg.com/",
              "gradient": "linear-gradient(45deg, #1976d2, #0d47a1)"
            },
            {
              "icon": "24",
              "name": "24美剧网",
              "desc": "以美剧资源为主的下载站",
              "url": "https://24pindao.tv/",
              "gradient": "linear-gradient(45deg, #1976d2, #0d47a1)"
            },
            {
              "icon": "🦅",
              "name": "迅雷电影",
              "desc": "高清迅雷下载资源",
              "url": "https://www.xl720.com/",
              "gradient": "linear-gradient(45deg, #1976d2, #0d47a1)"
            },
            {
              "icon": "🐂",
              "name": "悠悠MP4",
              "desc": "主打迅雷下载链接",
              "url": "https://www.uump4.cc/",
              "gradient": "linear-gradient(45deg, #4caf50, #2e7d32)"
            },
            {
              "icon": "▶",
              "name": "电影天堂",
              "desc": "专业的老牌下载站",
              "url": "https://www.dygod.net/",
              "gradient": "linear-gradient(45deg, #1976d2, #0d47a1)"
            },
            {
              "icon": "n",
              "name": "无名小站",
              "desc": "观影GYing...",
              "url": "https://www.gying.page/",
              "gradient": "linear-gradient(45deg, #2196f3, #1976d2)"
            },
            {
              "icon": "⬜",
              "name": "音范丝",
              "desc": "以蓝光、4K资源为主",
              "url": "https://www.yinfans.me/",
              "gradient": "linear-gradient(45deg, #333, #666)"
            },
            {
              "icon": "▶",
              "name": "BT影视",
              "desc": "提供4K、1080P高清资源",
              "url": "https://www.btbtla.com/",
              "gradient": "linear-gradient(45deg, #ff9800, #f57c00)"
            },
            {
              "icon": "👤",
              "name": "爱努努",
              "desc": "分享各种影视资源",
              "url": "https://video.ainunu.cc/",
              "gradient": "linear-gradient(45deg, #ff5722, #d84315)"
            }
          ]
        },
        {
          "id": "cloud",
          "label": "网盘",
          "items": [
            {
              "icon": "☁️",
              "name": "百度网盘",
              "desc": "海量影视资源分享",
              "url": "#",
              "gradient": "linear-gradient(45deg, #1976d2, #0d47a1)"
            },
            {
              "icon": "📁",
              "name": "阿里云盘",
              "desc": "高速下载影视资源",
              "url": "#",
              "gradient": "linear-gradient(45deg, #4caf50, #2e7d32)"
            },
            {
              "icon": "💾",
              "name": "蓝奏云",
              "desc": "影视资源存储分享",
              "url": "#",
              "gradient": "linear-gradient(45deg, #ff5722, #d84315)"
            }
          ]
        }
      ],
      "tools": []
    }
  ],
  "stats": {
    "toolCount": 96,
    "movieCount": 37
  }
};

/* ---------- 首页展示的四个主分类（与参考图一致，原有工具全部合并保留） ---------- */
const MAIN_CATEGORIES = (function () {
    const byId = new Map(TOOL_DATA.categories.map((category) => [category.id, category]));

    const collect = (ids) => {
        const seen = new Set();
        const list = [];
        ids.forEach((id) => {
            const category = byId.get(id);
            if (!category || !category.tools) return;
            category.tools.forEach((tool) => {
                const key = tool.name + '|' + tool.url;
                if (seen.has(key)) return;
                seen.add(key);
                list.push(tool);
            });
        });
        return list;
    };

    const entertainment = byId.get('entertainment');

    return [
        {
            id: 'development',
            icon: '💻',
            title: '开发工具',
            desc: '编程开发、接口与嵌入式资源',
            tools: collect(['development', 'api', 'embedded'])
        },
        {
            id: 'design',
            icon: '🎨',
            title: '设计工具',
            desc: '图像处理与设计创作',
            tools: collect(['design'])
        },
        {
            id: 'efficiency',
            icon: '⚡',
            title: '效率工具',
            desc: '格式转换、文本、系统与常用入口',
            tools: collect(['conversion', 'text', 'image', 'study', 'tools-collection'])
        },
        {
            id: 'entertainment',
            icon: '🎬',
            title: '娱乐工具',
            desc: '在线影视与网盘资源',
            tools: [],
            groups: entertainment ? entertainment.groups : []
        }
    ];
})();

const DOWNLOAD_APPS = [
    {
        name: '本利记',
        icon: '📱',
        version: '1.0.0',
        platform: 'Android',
        desc: '轻量好用的记账应用，帮你记录日常收支、理清每一笔开销。',
        tags: ['Android', 'APK 安全包', '记账工具'],
        url: 'https://pub-209e6561f50440b7bd54564b4faf117a.r2.dev/本利记-1.0.0.apk',
        file: '本利记-1.0.0.apk'
    },
    {
        name: 'BCUninstaller',
        icon: '🧹',
        version: '6.3.0',
        platform: 'Windows',
        desc: '专业的 Windows 软件卸载工具，支持批量扫描与卸载程序，并清理残留项。',
        tags: ['Windows', 'EXE 安装包', '卸载工具'],
        url: 'https://pub-209e6561f50440b7bd54564b4faf117a.r2.dev/BCUninstaller_6.3.0_setup.exe',
        file: 'BCUninstaller_6.3.0_setup.exe'
    },
    {
        name: 'Everything',
        icon: '🔎',
        version: '1.4.1',
        platform: 'Windows',
        desc: '极速文件搜索工具，索引全盘文件名，输入关键词即可秒级定位文件。',
        tags: ['Windows', '绿色版', '搜索工具'],
        url: 'https://www.voidtools.com/downloads/',
        file: 'Everything 官网下载页'
    }
];

/* ---------- 主题 ---------- */
const THEME_KEY = 'bin-theme';

function setBinTheme(theme) {
    const next = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try {
        localStorage.setItem(THEME_KEY, next);
    } catch (e) { }
}

function toggleBinTheme() {
    const current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    setBinTheme(current === 'dark' ? 'light' : 'dark');
}

window.setBinTheme = setBinTheme;
window.__binToggleTheme = toggleBinTheme;

/* ---------- 独立页面（downloads.html）交互 ---------- */
function initStandalonePage() {
    if (document.body.dataset.page !== 'downloads') return;

    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
        btn.addEventListener('click', toggleBinTheme);
    });

    const header = document.querySelector('.site-header');
    const backTop = document.querySelector('[data-back-top]');

    const onScroll = () => {
        if (header) header.classList.toggle('scrolled', window.scrollY > 20);
        if (backTop) backTop.classList.toggle('show', window.scrollY > 520);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    if (backTop) {
        backTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    onScroll();
}

document.addEventListener('DOMContentLoaded', initStandalonePage);

/* ---------- 首页 Vue 应用 ---------- */
if (window.Vue) {
    const { createApp } = Vue;

    createApp({
        data() {
            return {
                categories: MAIN_CATEGORIES,
                apps: DOWNLOAD_APPS,
                stats: {
                    tools: TOOL_DATA.stats.toolCount,
                    movies: TOOL_DATA.stats.movieCount
                },
                query: '',
                activeCategory: 'all',
                movieTab: 'online',
                mobileOpen: false,
                scrolled: false,
                showTop: false,
                activeNav: 'home'
            };
        },

        computed: {
            allTools() {
                const list = [];
                this.categories.forEach((category) => {
                    if (!category.tools || !category.tools.length) return;
                    category.tools.forEach((tool) => {
                        list.push({
                            icon: tool.icon || category.icon,
                            name: tool.name,
                            desc: tool.desc,
                            url: tool.url,
                            category: category.title,
                            categoryId: category.id
                        });
                    });
                });
                return list;
            },

            searchResults() {
                const keyword = this.query.trim().toLowerCase();
                if (!keyword) return [];

                const matched = [];
                this.allTools.forEach((tool) => {
                    const name = String(tool.name || '').toLowerCase();
                    const desc = String(tool.desc || '').toLowerCase();
                    const cat = String(tool.category || '').toLowerCase();
                    let score = -1;

                    if (name === keyword) score = 0;
                    else if (name.startsWith(keyword)) score = 1;
                    else if (name.includes(keyword)) score = 2;
                    else if (desc.includes(keyword) || cat.includes(keyword)) score = 3;

                    if (score >= 0) matched.push({ tool, score });
                });

                return matched
                    .sort((a, b) => a.score - b.score || a.tool.name.localeCompare(b.tool.name, 'zh-CN'))
                    .slice(0, 60)
                    .map((item) => item.tool);
            },

            activeCategoryInfo() {
                return this.categories.find((item) => item.id === this.activeCategory) || null;
            },

            currentMovieGroup() {
                const info = this.activeCategoryInfo;
                if (!info || !info.groups) return { items: [] };
                return info.groups.find((group) => group.id === this.movieTab) || info.groups[0] || { items: [] };
            }
        },

        methods: {
            categoryCount(category) {
                if (!category) return 0;
                if (category.groups) {
                    return category.groups.reduce((total, group) => total + group.items.length, 0);
                }
                return category.tools.length;
            },

            selectCategory(id, scrollToTools) {
                this.activeCategory = id;
                this.query = '';
                const info = this.categories.find((item) => item.id === id);
                this.movieTab = info && info.groups && info.groups.length ? info.groups[0].id : 'online';
                this.mobileOpen = false;

                if (scrollToTools) {
                    this.$nextTick(() => this.go('tools', false));
                }
            },

            go(id, updateNav) {
                if (updateNav !== false) this.activeNav = id;
                this.mobileOpen = false;

                const target = document.getElementById(id);
                if (!target) return;

                const header = document.querySelector('.site-header');
                const headerHeight = header ? header.offsetHeight : 0;
                const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 22;

                window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
            },

            focusSearch() {
                this.go('home');
                window.setTimeout(() => {
                    if (this.$refs.searchInput) {
                        this.$refs.searchInput.focus({ preventScroll: true });
                    }
                }, 380);
            },

            toggleTheme() {
                window.__binToggleTheme();
            },

            toTop() {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        },

        watch: {
            mobileOpen(isOpen) {
                document.body.style.overflow = isOpen ? 'hidden' : '';
            }
        },

        mounted() {
            this._onScroll = () => {
                this.scrolled = window.scrollY > 20;
                this.showTop = window.scrollY > 560;
            };

            this._onKey = (event) => {
                if ((event.ctrlKey || event.metaKey) && (event.key === 'k' || event.key === 'K')) {
                    event.preventDefault();
                    this.focusSearch();
                }
                if (event.key === 'Escape') {
                    if (this.query) this.query = '';
                    this.mobileOpen = false;
                }
            };

            window.addEventListener('scroll', this._onScroll, { passive: true });
            window.addEventListener('keydown', this._onKey);
            this._onScroll();
        },

        beforeUnmount() {
            window.removeEventListener('scroll', this._onScroll);
            window.removeEventListener('keydown', this._onKey);
            document.body.style.overflow = '';
        }
    }).mount('#app');
}