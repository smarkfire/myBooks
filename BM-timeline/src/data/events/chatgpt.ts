import type { TimelineEvent } from "../types";

export const ev_chatgpt: TimelineEvent = {
  id: "chatgpt",
  era: "chat",
  year: 2022,
  month: 11,
  dateLabel: "2022 年 11 月 30 日",
  title: "对话界面把大模型送进大众",
  technique: "ChatGPT",
  tracks: ["model", "turn"],
  problem: "强大的模型若没有简单入口，就只留在开发者圈子里。",
  summary: "基于对齐后的对话模型开放给公众，使用量爆炸，迫使全社会重新理解 AI。",
  background: "InstructGPT 路线成熟；Web 对话把门槛降到聊天。",
  method: "对话式产品封装 + 持续迭代的模型后端。",
  impact: "教育、办公、创作与监管同时被卷入；「生成式 AI」成为公共议题。",
  people: [{ name: "OpenAI", role: "产品发布方" }],
  sources: [
    {
      kind: "news",
      title: "Introducing ChatGPT",
      outlet: "OpenAI",
      year: 2022,
      url: "https://openai.com/blog/chatgpt",
    },
  ],
};
