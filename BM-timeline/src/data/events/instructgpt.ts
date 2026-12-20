import type { TimelineEvent } from "../types";

export const ev_instructgpt: TimelineEvent = {
  id: "instructgpt",
  era: "chat",
  year: 2022,
  month: 1,
  dateLabel: "2022 年",
  title: "按人的偏好对齐输出",
  technique: "InstructGPT / RLHF",
  tracks: ["model", "learn"],
  problem: "预训练模型会续写网页，不一定会按用户意图回答。",
  summary: "用人类反馈训练奖励模型，再强化学习微调，使输出更贴指令、更少有害内容。",
  background: "GPT-3 能力强但「不听使唤」；产品化需要可控。",
  method: "监督微调 + 奖励模型 + PPO 等策略优化。",
  impact: "对齐技术成为对话产品的标配，也引出奖励作弊与价值争议。",
  people: [{ name: "OpenAI InstructGPT 团队", role: "发布方" }],
  sources: [
    {
      kind: "paper",
      title: "Training language models to follow instructions with human feedback",
      outlet: "arXiv",
      year: 2022,
      url: "https://arxiv.org/abs/2203.02155",
    },
  ],
};
