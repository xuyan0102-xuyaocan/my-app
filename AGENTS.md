# AGENTS

This file is for AI agents (Hermes, Claude Code, Codex) working in this project.

## Project Overview

**人工智能辅助办公平台** — 面向知识工作者和企业团队，提供 AI 驱动的办公自动化能力。

**解决的问题：**
- 重复性办公任务（文档整理、数据汇总、会议纪要）耗时低效
- 跨工具信息割裂，需要手动在不同平台间切换
- 缺乏统一的 AI 助手来理解上下文并执行多步任务

**目标用户：**
- 个人知识工作者（内容创作者、分析师、项目经理）
- 中小企业团队（需要自动化办公流程但无力自建系统）

**核心能力：**
- 📄 文档智能处理：自动摘要、格式转换、内容提取、多文档对比
- 📊 数据分析辅助：Excel/CSV 智能分析、图表生成、异常检测
- 📝 会议与沟通：语音转文字、会议纪要生成、邮件/消息智能回复
- 🔗 工具集成：与主流办公平台（飞书、钉钉、微信、邮件、云盘）打通
- 📅 任务管理：智能待办整理、日程优化、自动提醒

## Build Commands

```bash
npm install
npm run dev
npm run build
npm run typecheck
```

## Architecture

**数据流：**

```
用户输入（语音/文字/文件）
  │
  ▼
┌─────────────────────────────────────────┐
│           AI 引擎路由层                    │
│  (choose-engine → Claude Code / Codex)   │
└─────────────────────────────────────────┘
  │
  ├─▶ 文档处理 → LLM + 文档解析器 → 结构化输出
  ├─▶ 数据分析 → Python (pandas/openpyxl) → 可视化
  ├─▶ 工具集成 → MCP 客户端 → 第三方 API
  └─▶ 任务调度 → Cron + Kanban → 状态追踪
  │
  ▼
┌─────────────────────────────────────────┐
│           数据存储层                      │
│  Supabase (用户数据) + 本地文件存储       │
└─────────────────────────────────────────┘
```

**服务划分：**

| 服务 | 职责 | 技术 |
|---|---|---|
| **API 网关** | 统一入口、鉴权、限流 | Next.js API Routes |
| **AI 引擎** | 多模型路由、上下文管理 | Hermes + Claude Code |
| **文档服务** | PDF/Word/Excel 解析与生成 | python-docx, openpyxl, pymupdf |
| **集成服务** | 飞书/钉钉/微信等 MCP 客户端 | MCP 协议 |
| **任务调度** | 定时任务、状态追踪 | Hermes Cron + Kanban |
| **数据存储** | 用户数据、会话历史 | Supabase (PostgreSQL) |

## Security Baseline

- Validate all input server-side
- Never trust client-provided identity, scope, or permissions
- Use Supabase RLS for row-level data isolation
- Store secrets in .env.local — never commit credentials
- No secrets in logs or error messages
- Follow OWASP Top 10

## Engine Guidance

- Complex multi-file changes, new features → Claude Code
- Quick targeted fixes, single-file changes → Codex
- Deploy, monitor, notify, schedule → Hermes
- UI/UX exploration before coding → Claude Design (human step)
- Not sure? Tell Hermes: run choose-engine

## Monitoring

- Health endpoint: `/api/health`
- Error tracking: Sentry（前端 + 后端）
- Uptime: Uptime Kuma 轮询 `/api/health` 每 60s
- AI 调用监控：记录模型调用次数、延迟、错误率
- 用户行为：匿名化统计功能使用频率，指导迭代优先级

## Deployment

- Platform: Vercel
- Production: main branch → automatic deploy
- Preview: feature branches → preview deployment

## Commit Conventions

- One commit per meaningful change
- Never commit .env.local or credentials
