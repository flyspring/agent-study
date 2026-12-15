# Sigma 研究与维护

## 开始前

读取 main 最新提交、AGENTS、PROGRESS、TASKS、课程标准、设计规范、来源和最近变更。发布入口 index.html，唯一在线数据目录 lessons/v4/。根目录 reader.js 和 unit*.js 是阶段快照，不由 Pages 复制，勿在那里更新课程。原版长课保留地址。

## 每日研究

1. 核对论文与独立复现，轮查 Microsoft AI Agents for Beginners、Hugging Face Agents Course、AI Agent Book、Agentic Design Patterns 及官方工程博客。社区线索来自 Hacker News、Product Hunt、YC 和作者日志，追至一手来源后再写。
2. 选一处项目变更，核实归档状态、维护者、发布标签与文件指纹。追踪入口、状态变化、失败分支和测试，记录复现环境。仅 README 不足以支持运行机制。
3. 对 Personal Agent 记录授权范围、记忆可纠正性、触发与退出方法。海外应用记录用户任务、体验、公开功能、证据范围、成本和替代路径。Codex 或 Claude Code 归因需要作者的开发记录。教程与实际交付分列。
4. 以规范化 URL、课号、问题和结论去重。同题新证据更新原条目；无实质变化时跳过。先在 study.js 的 refs 注册名称与原始链接，front 增加来源键、札记和从零计的课程下标。产品资料另填披露摘要。正文只写可信静态文本，严禁直接插入外部 HTML、私人资料和日志。

## 每周复盘

对用户主动提供的匿名反馈分类，优先处理事实错误、失效链接和难以操作的实验。进度保存在个人浏览器，不能假定可远程读取。周报列已学模块、自测待复习项、实验错误、知识关联与下周练习，缺少资料写明未知。只在私人渠道交付个人复盘。

## 验收与发布

修改 unit 文件时保持原课号与顺序。每课数组依次为正文、用 > 分隔的节点、问题、答案和来源键，每日一个纯函数实验。调整主题需同步 outline、CURRICULUM、challenge 和关联路径。执行 node checks.cjs，浏览器检查 360px 与桌面两种主题、实验边界和原课回链。更新 SOURCES、CHANGELOG、PROGRESS 和 QA_REPORT。先走审阅分支，按已授权流程合并；核对对应提交的 Pages 工作流和线上静态资产。失败时记录运行链接，修复后重验。未经授权不外发周报或删除文件。此文档不自动启动调度。