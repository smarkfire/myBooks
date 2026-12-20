import type { TimelineEvent } from "../types";

export const ev_o1: TimelineEvent = {
  id: "o1",
  era: "act",
  year: 2024,
  month: 9,
  dateLabel: "2024 年 9 月",
  title: "把算力花在答题的路上",
  technique: "o1 推理模型",
  tracks: ["model", "learn"],
  problem: "同样参数下，一步生成难以应对数学、代码等需要中间步骤的题。",
  summary: "OpenAI o1 系列强调测试时扩展：用更长的内部推理轨迹换准确率。",
  background: "思维链提示有效，但需要系统化训练与产品化的「思考」时间。",
  method: "强化学习等技术强化多步推理；推理时分配更多计算。",
  impact: "「测试时计算」成为与预训练规模并列的杠杆。",
  people: [{ name: "OpenAI", role: "发布方" }],
  sources: [
    {
      kind: "news",
      title: "Introducing OpenAI o1",
      outlet: "OpenAI",
      year: 2024,
      url: "https://openai.com/o1/",
    },
  ],
};
