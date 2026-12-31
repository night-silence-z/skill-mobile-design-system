# 移动端 UI 与交互设计 · Mobile UI Design

让 AI 助手在设计和审查手机界面时，先看用户这一刻要完成什么，再决定哪些内容该同屏、哪些操作该保留、状态切换时如何反馈。

适用于移动 Web、H5、小程序与 App 原型。中文编写，可独立使用，也能配合已有设计系统。没有固定的品牌、配色或组件库要求。

**一个例子**　用户提交表单后立即切换对象，上一条请求的成功提示却出现在新对象上。此时先核对提交对象和请求序号，清理过期回调，再决定进度如何过渡到结果。把动画调快无法解决提示归属错误。

## 安装

**使用 [Skills CLI](https://github.com/vercel-labs/skills)**，在目标项目目录运行以下命令，按提示选择客户端及安装范围。

```bash
npx skills add night-silence-z/skill-mobile-design-system --skill mobile-ui-design
```

**手动安装到 Codex**　[下载仓库 ZIP](https://github.com/night-silence-z/skill-mobile-design-system/archive/refs/heads/main.zip) 并解压，将 [skills/mobile-ui-design](skills/mobile-ui-design/) 整个文件夹复制到项目的 `.agents/skills/`。最终应能找到 `.agents/skills/mobile-ui-design/SKILL.md`。如果已有同名技能，先比较本地改动。其他客户端按各自的技能目录安装，保留文件夹内部结构。

旧调用名为 `$mobile-design-system`。新安装使用 `$mobile-ui-design`。需要继续使用旧提示词时，请保留新技能，并将仓库中的 [旧名入口](skills/mobile-design-system/) 一并放入同一技能目录，两个文件夹并列。旧名入口只转交请求。

## 试一试

在 Codex 对话里任选一段。只想评审时，可以明确说“先不改代码”。

**新建页面**

> 用 $mobile-ui-design 设计一个手机端车次比较页。旅客最关心到达时间、总价和退改限制。请演示长站名、售罄和无结果三种情况。

**局部调整**

> 用 $mobile-ui-design 检查这个表单在 360px 宽度下的底部遮挡。保留现有配色和按钮样式，只调整键盘弹出后被挡住的最后一项。

**审查动效**

> 用 $mobile-ui-design 审查保存反馈。分别说明快速成功、请求失败、切换对象和中途开启减少动态效果时，用户应该看到什么、还能做什么。先不改代码。

## 按问题查阅

| 想解决的问题 | 对应资料 |
| --- | --- |
| 列表太挤，比较信息又不能少 | [场景选择与常见反馈](skills/mobile-ui-design/references/decisions.md) |
| 字号、窄屏、安全区、多语言和文字放大 | [基础设计与适配](skills/mobile-ui-design/references/foundations.md) · [可选参数](skills/mobile-ui-design/assets/design-tokens.json) |
| 表单、面板、返回、重复操作与错误恢复 | [组件与交互](skills/mobile-ui-design/references/components.md) |
| 动画节奏、手势中断、进度与结果如何衔接 | [动效设计](skills/mobile-ui-design/references/motion.md) · [编排与手势](skills/mobile-ui-design/references/motion-flows.md) · [26 个时序样本和 3 组编排](skills/mobile-ui-design/assets/motion.json) |
| 如何区分静态检查、模拟操作和真机验证 | [检查清单与 Playwright 示例](skills/mobile-ui-design/references/checks.md) |

## 使用边界

- [技能入口](skills/mobile-ui-design/SKILL.md)按任务选择参考资料。设计与审查无需安装其他技能或运行脚本。字号与间距样本面向中文手机 Web，使用其他语言和原生平台时请按实际内容与宿主规范调整。
- 可选的 [Web 布局检查脚本](skills/mobile-ui-design/scripts/probe-layout.js) 在已加载的页面里读取当前视口，列出横向溢出、小触控目标和中心遮挡疑点。它不会点击、滚动或上传报告。运行文档中的示例需要已有 Playwright 测试环境。
- 脚本只检查当前 Web 文档，无法覆盖原生控件、真实软键盘或设备手感。正式验收请按目标设备与项目标准复测。
