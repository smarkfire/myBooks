import type { TimelineEvent } from "../types";

export const ev_operator: TimelineEvent = {
  id: "operator",
  era: "act",
  year: 2025,
  month: 1,
  dateLabel: "2025 年 1 月",
  title: "浏览器里的行动代理",
  technique: "Operator",
  tracks: ["agent"],
  problem: "用户要的是完成网页任务，而不是又一个聊天窗口。",
  summary: "OpenAI 等推出面向浏览器操作的代理产品，把点击与填表纳入对话。",
  background: "Computer use 能力需要产品壳与安全策略。",
  method: "浏览器环境 + 视觉/DOM 感知 + 用户确认关键步骤。",
  impact: "「代理」从演示变成可订阅功能，竞争转向可靠完成长任务。",
  people: [{ name: "OpenAI", role: "产品发布方" }],
  sources: [
    {
      kind: "news",
      title: "Introducing Operator",
      outlet: "OpenAI",
      year: 2025,
      url: "https://openai.com/index/introducing-operator/",
    },
  ],
};
