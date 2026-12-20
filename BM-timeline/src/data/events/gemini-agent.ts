import type { TimelineEvent } from "../types";

export const ev_gemini_agent: TimelineEvent = {
  id: "gemini-agent",
  era: "act",
  year: 2026,
  month: 12,
  dateLabel: "2026 年 12 月",
  title: "常驻代理成为默认交互",
  technique: "持久代理模式",
  tracks: ["agent", "turn"],
  problem: "每次对话从零开始，长工作无法托付。",
  summary: "主流助手提供更持久的代理模式：跨会话记住目标、继续未完成的工作。",
  background: "2024–2026 年工具、屏幕与推理已经齐备，缺的是「托付关系」的产品形态。",
  method: "长期记忆、任务队列与权限模型结合。",
  impact: "竞争从单次回答质量，转向能否可靠地替人盯住一件事直到做完。",
  people: [{ name: "各主要模型实验室", role: "并行推进" }],
  sources: [
    {
      kind: "news",
      title: "企业级代理与助手扩展相关公告",
      outlet: "厂商博客",
      year: 2026,
    },
  ],
};
