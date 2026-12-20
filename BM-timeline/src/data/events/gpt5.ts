import type { TimelineEvent } from "../types";

export const ev_gpt5: TimelineEvent = {
  id: "gpt5",
  era: "act",
  year: 2025,
  month: 8,
  dateLabel: "2025 年 8 月",
  title: "主力模型把工具与推理收成一体",
  technique: "GPT-5 世代主力模型",
  tracks: ["model", "agent"],
  problem: "用户不愿在「聊天模型」和「推理模型」之间手动切换。",
  summary: "新一代主力模型把长思考、工具与多模态默认织进同一产品入口。",
  background: "o 系列与工具调用已验证，产品需要统一体验。",
  method: "路由与训练阶段融合推理与工具使用。",
  impact: "默认助手开始按任务自动加深思考与调用工具，而不是只回一段话。",
  people: [{ name: "OpenAI 等", role: "产品发布方" }],
  sources: [
    {
      kind: "news",
      title: "GPT-5 发布相关公告",
      outlet: "OpenAI",
      year: 2025,
    },
  ],
};
