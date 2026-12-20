import type { TimelineEvent } from "../types";

export const ev_transformer: TimelineEvent = {
  id: "transformer",
  era: "pretrain",
  year: 2017,
  month: 6,
  dateLabel: "2017 年 6 月",
  title: "丢掉循环，只留注意力",
  technique: "Transformer",
  tracks: ["model", "learn", "turn"],
  problem: "RNN 难以并行，长程依赖仍吃力。",
  summary: "「Attention Is All You Need」用自注意力与前馈层堆叠序列模型，训练可高度并行。",
  background: "机器翻译需要更快、更强的序列骨干；GPU 集群奖励可并行算法。",
  method: "多头自注意力、位置编码、编码器–解码器堆叠。",
  impact: "此后几乎所有大语言模型与多模态骨干都长在这棵树上。",
  people: [
    { name: "Ashish Vaswani", role: "作者" },
    { name: "Noam Shazeer", role: "作者" },
    { name: "Niki Parmar", role: "作者" },
  ],
  sources: [
    {
      kind: "paper",
      title: "Attention Is All You Need",
      outlet: "NeurIPS",
      year: 2017,
      url: "https://arxiv.org/abs/1706.03762",
    },
  ],
};
