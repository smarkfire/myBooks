import type { TimelineEvent } from "../types";

export const ev_computer_use: TimelineEvent = {
  id: "computer-use",
  era: "act",
  year: 2024,
  month: 10,
  dateLabel: "2024 年 10 月",
  title: "模型开始点鼠标",
  technique: "Computer Use",
  tracks: ["agent", "turn"],
  problem: "只靠 API 工具，许多软件没有干净接口。",
  summary: "Anthropic 等展示让模型看屏幕、移动光标、键入文字，直接操作图形界面。",
  background: "工具调用适合结构化 API；真实工作流大量存在于 GUI。",
  method: "截屏感知 + 动作空间（点击、输入）+ 安全限制。",
  impact: "智能体从「调 API」走向「用电脑」；可靠性与权限问题同时放大。",
  people: [{ name: "Anthropic", role: "早期产品化推动方之一" }],
  sources: [
    {
      kind: "news",
      title: "Computer use",
      outlet: "Anthropic",
      year: 2024,
      url: "https://www.anthropic.com/news/3-5-models-and-computer-use",
    },
  ],
};
