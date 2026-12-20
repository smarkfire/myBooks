import type { TimelineEvent } from "../types";

export const ev_react: TimelineEvent = {
  id: "react",
  era: "chat",
  year: 2022,
  month: 10,
  dateLabel: "2022 年",
  title: "推理和行动交织",
  technique: "ReAct",
  tracks: ["agent"],
  problem: "只思考不行动，拿不到外部信息；只调用工具不思考，容易乱点。",
  summary: "在同一轨迹里交替生成推理痕迹与工具调用，提升问答与决策的可追踪性。",
  background: "工具使用与思维链各自发展，需要统一的交互格式。",
  method: "Thought / Action / Observation 循环。",
  impact: "成为智能体提示范式的重要模板，影响后续 Agent 框架。",
  people: [
    { name: "Shunyu Yao", role: "作者" },
  ],
  sources: [
    {
      kind: "paper",
      title: "ReAct: Synergizing Reasoning and Acting in Language Models",
      outlet: "arXiv",
      year: 2022,
      url: "https://arxiv.org/abs/2210.03629",
    },
  ],
};
