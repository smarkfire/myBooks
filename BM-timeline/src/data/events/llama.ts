import type { TimelineEvent } from "../types";

export const ev_llama: TimelineEvent = {
  id: "llama",
  era: "chat",
  year: 2023,
  month: 2,
  dateLabel: "2023 年 2 月",
  title: "开放权重改写生态",
  technique: "LLaMA",
  tracks: ["model", "turn"],
  problem: "最强模型若只能通过 API 使用，研究与创业会被锁在围墙内。",
  summary: "Meta 发布 LLaMA 系列权重与论文，社区迅速跟进微调与蒸馏。",
  background: "闭源 API 与开源小模型并存；需要接近前沿的可研究基座。",
  method: "高质量数据与规模化训练，以研究许可或社区许可分发权重。",
  impact: "本地部署、垂直微调与开放评测加速；模型栈出现「闭源尖端 + 开源基座」双轨。",
  people: [{ name: "Meta AI", role: "发布方" }],
  sources: [
    {
      kind: "paper",
      title: "LLaMA: Open and Efficient Foundation Language Models",
      outlet: "arXiv",
      year: 2023,
    },
  ],
};
