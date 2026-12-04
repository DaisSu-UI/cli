# 更新日志

## 0.3.12

2026-12-04 · 同步图片共享转场与原生性能配置

- 同步 UI 0.3.12 的 ImagePreview.sharedTransition 公开类型、缩略图返回约束与示例。
- 同步 glass.autoUpdate 的 Android 采样边界和 PagedList 空闲刷新状态约束。
- 更新 API 站接入摘要与当前离线知识快照，保留 0.3.11 及历史版本数据。
- 测试文件并发限制为 2，降低多核工作站校验历史快照时的临时空间峰值，保留完整用例。

## 0.3.11

2026-12-04 · 统一当前 UI 能力与离线知识库

- 同步 UI 0.3.11 图片保存适配器、玻璃按钮配置、主题规范及共享卡片转场与缓动参数。
- 同步 MapPicker 圆形玻璃控件及 MapLocation 默认 2D、重新进入重置与视角开关，保留历史快照。

## 0.3.10

2026-12-04 · 地图玻璃控件与视角控制

- 同步 MapLocation 默认 2D 与 showDimensionControl 显示配置，保留 0.3.9 历史快照。
- 同步 MapPicker 圆形玻璃取消、确认及定位按钮说明与公开 API。

## 0.3.9

2026-12-04 · 全屏地图与回到定位点

- 同步 MapLocation 全屏底图、悬浮返回按钮及回到原定位点的行为说明。
- 回到定位点保持缩放，不请求设备定位或修改固定标记；保留 0.3.8 只读地图快照。

## 0.3.8

2026-12-04 · 只读地图查看

- 同步 UI MapLocation 公开 API、Primitive / Parts、只读坐标约束与 Demo。
- 保留历史知识快照，选址使用 MapPicker，位置查看使用 MapLocation。

## 0.3.6

2026-12-03 · 同步菜单项状态与主题色修复

- 同步 UI 0.3.6 的 Popover 菜单项 disabled / loading 参数、行为约束、Demo、类型与 ActionSheet 加载居中修复。
- 同步 Radio / Checkbox 默认选中色跟随主题 primary 的修复，保留 checkedColor 覆盖优先级。
- 保留 UI 0.3.5 及历史版本快照，消费端按实际安装版本查询。

## 0.3.5

- 同步 UI 0.3.5 的离线快照与更新记录，保留历史版本资料。
- 删除 GitHub 到 GitLab 的同步工作流，改为源码仓库本地 pre-push 镜像；镜像失败不阻断 GitHub 推送和 npm 发布。

## 0.3.4

- 同步 UI 0.3.4 的离线快照与发布说明，保留 0.3.3 及历史数据。
- 组件 API 沿用 0.3.3，本次 UI 修复内部 demo 的 workspace 依赖与干净安装门禁。

## 0.3.3

- 同步 UI 0.3.3 的 KeyboardProvider、KeyboardScrollView、useKeyboard / useKeyboardAvoidance、使用说明与示例。
- 同步 MapPicker 地图面板比例、稳定选择列表与 FloatingPanel 滚动/拖动交接的源码和使用约束。
- 保留 0.3.2 及历史快照。

## 0.3.2

2026-12-03 · 同步键盘避让与地图选址配置

- 收录 UI 0.3.2 的 ConfigProvider 键盘避让委托、MapPicker 展示开关与公开文档；保留已发布版本的历史快照。

## 0.3.1

2026-12-02 · 同步 UI 0.3.1 正式版知识库

- 新增 UI `0.3.1` 的离线快照，覆盖 MapPicker、逆地理与分页协议、选址结果字段、地址回显去重及定位错误恢复。
- 同步 Button / Card / ActionSheet / Upload 的公开参数、示例和平台约束，CLI、MCP 与消费端 Skill 共用提取结果。
- 保留 UI `0.2.0` 及所有历史版本快照，继续优先匹配消费项目实际安装版本，不将新版契约用于旧版项目。

## 0.2.0

2026-12-01 · 同步 UI 0.2.0 正式版组件契约

- 收录 UI `0.2.0` 的离线知识快照，保留历史版本资料，CLI、MCP 和消费端 Skill 共用同一份组件数据。
- 同步 Primitive / Parts、Daisu 语义主题、完整 Motion、公开导入入口及破坏性迁移说明；组件参数、示例与平台边界继续从 UI 唯一来源提取。
- 知识提取识别拆分后的控制器默认值与 Root 的 `render(state)` 内容插槽，移除旧版 Tabs 类型特判，并验证 TextFieldRoot 的真实公开入口。
- 更新正式版 `latest` 安装及接入说明；项目查询继续匹配实际安装的 UI 版本，不静默套用新版 API。

## 0.1.0-beta.9

2026-11-27 · 同步 UI beta.10 表单与 Demo 修复

- 收录 UI `0.1.0-beta.10` 的完整离线快照，更新组件源码、类型、示例、主题变量和更新记录，保留已有历史快照。
- 同步 FormItem 的必填与非必填标题对齐、上下布局字段对齐，以及 Cell 的 titleWidth 仅约束左右布局的使用规则。
- 更新文档菜单拆分、Demo 入口缓存恢复与接入约束；CLI、MCP 和消费端 Skill 共用同一份 UI 版本资料。
- 明确 CLI 默认安装使用 npm latest 渠道，更新 README 与文档站生成说明。

## 0.1.0-beta.8

2026-11-27 · 同步 UI 多语言与交互参数

- 收录 UI `0.1.0-beta.9` 的完整离线快照，同步组件公开类型、参数、事件、示例、主题变量及更新记录。
- 更新 Form 的 `errorType` 联合类型和 `message + toast` 组合用法，以及必填标题对齐、首错单条提示和重置清理约束。
- 同步三语言配置、日历与手势状态、嵌套弹层、Slider 和 Swiper 的最新说明；CLI、MCP 和消费端 Skill 使用同一份版本化组件资料。
- 保留历史 UI 快照；同步生成文档站的 CLI 接入页与摘要清单。

## 0.1.0-beta.7

- 收录 UI `0.1.0-beta.6` 的完整离线快照，包括 Popup 标题、统一弹层关闭样式、主题变量、示例与更新记录。
- 同步 Lynx 4.0 编译目标和 `@lynx-js/types@4.0.0` 开发基线，保留历史 UI 快照各自的依赖与平台约束。
- 更新 CLI、MCP 与消费端 Skill 的版本选择说明、GitHub 源码链接及 UI 维护者资料归属；安装示例与实际发布的 latest 渠道对齐。
- 构建自动同步新增接入模板与文档资料，发布时继续验证精确版本、源码提交和产物摘要。

## 0.1.0-beta.6

- 默认源码仓库和 npm 包元信息更新为 GitHub DaisSu-UI/cli。
- 通过 GitHub Actions 验证、打包和发布 npm，复用校验产物并核对版本、main 来源与 SHA-512。
- 补全组件公开 API 与辅助类型文档快照。

## 0.1.0-beta.5

- 修复新 Runner 的离线安装包校验和 CI 凭据对测试的影响，通过 GitLab 自动发布 npm 首页居中修正版。

## 0.1.0-beta.4

- npm 默认首页采用居中 Logo、标题、徽章与导航，补齐公开图片和 HTTPS 包元数据。
- 区分 developer 开发与 main 发布分支，通过版本标签自动验证并发布 npm，校验产物摘要、版本与源码来源，支持重复任务核对。

## 0.1.0-beta.3

- npm README 使用品牌 Logo 与居中头部，统一标题、简介、徽章、导航和首屏分隔布局。
- 使用公开可加载的徽章，新增随包分发的品牌图标；补齐 HTTPS 仓库、主页和问题反馈地址。

## 0.1.0-beta.2

- 首次以 `@daisu-ui/cli` 发布到 npmjs，提供 `beta` 标签安装与 npx 用法；收录 `@daisu-ui/ui@0.1.0-beta.3` 并兼容历史组件包名。

- 兼容当前 @daisu-ui/ui 包名及历史 daisu-ui 快照；项目检测、源码检查和知识提取按真实公开入口工作。

- 完善 AI 总览、CLI 安装与版本选择、MCP 客户端配置和会话验证、Skill 生命周期；配置示例与客户端表格从适配器生成，统一独立源码仓库入口。

- 本地 UI/CLI 构建自动同步，文档开发与 CLI dev 支持串行监听；CI 只读校验，单仓库独立运行。无内容变化不改生成文件与快照时间。

- UI 接入说明统一由 CLI 导出为文档站页面，命令和 MCP 表来自实际注册；附生成摘要和严格只读的一致性检查。
- 增加离线全文搜索命令及 daisu_search，按来源文档去重，限制结果数量。
- 收录 UI 的 LLM 与逐组件约束，通过 daisu://guides/{guide} 读取；保留历史版本快照。
- 独立 tarball 验收覆盖文档导出、搜索与约束资源；CI 可同时检查 UI 知识和接入说明。

## 0.1.0-beta.1

2026-11-25 · 开发中，尚未发布到 npm

- 增加有依据的客户端自动识别；候选不明确时要求指定。
- Codex、Claude Code、OpenCode 增加只读登记查询，区分服务可调用、已登记、待批准和未知状态。
- 增加工具过滤、禁用状态和启动命令覆盖诊断；保留实际会话需单独确认的说明。
- 从真实 JSDoc 提取 since、deprecated、replacement，支持组件、属性和 Hook 弃用诊断。
- 增加 data list/check、快照摘要、完整源码输入指纹和 sync --check。
- 增加仅显式联网的 update --check，不自动检查或安装更新。
- 增加符合现有旧版 GitLab 的 CI、统一 verify 和发布版本校验，保留手动发布方式。

## 0.1.0-beta.0

2026-11-25 · 开发中，尚未发布到 npm

- 提供 Daisu UI 离线 API、文档、示例、主题变量和更新记录查询。
- 从独立 UI 仓库提取版本化数据，不依赖主业务工程。
- 提供 ReactLynx TSX/JSX 项目诊断、使用统计和 lint。
- 提供 stdio MCP、10 个只读工具、组件文档资源与使用 Prompt。
- 提供 10 个客户端 ID 的 Agent/MCP 配置生命周期、Skill 与 Instructions。
- 支持 dry-run、幂等更新、共享内容归属、原子替换和修改保护。
- 默认从本地 CLI 启动 MCP，支持 npm tarball 离线独立消费检查。
