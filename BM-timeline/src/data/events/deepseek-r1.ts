import type { TimelineEvent } from "../types";

export const ev_deepseek_r1: TimelineEvent = {
  id: "deepseek-r1",
  era: "act",
  year: 2025,
  month: 1,
  dateLabel: "2025 年 1 月",
  title: "开放权重的推理模型拉低门槛",
  technique: "DeepSeek-R1",
  tracks: ["model", "turn"],
  problem: "强推理若只有闭源 API，研究与本地部署跟不上。",
  summary: "DeepSeek 发布 R1 等推理取向模型与技术报告，社区可复现与蒸馏。",
  background: "o1 类能力引发需求；开源侧需要可训练、可部署的对应物。",
  method: "大规模强化学习与推理轨迹训练，配合开放权重策略。",
  impact: "推理能力从「少数 API」扩散到更广的工程与研究社区。",
  people: [{ name: "DeepSeek", role: "发布方" }],
  sources: [
    {
      kind: "paper",
      title: "DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning",
      outlet: "arXiv",
      year: 2025,
      url: "https://arxiv.org/abs/2501.12948",
    },
  ],
};
