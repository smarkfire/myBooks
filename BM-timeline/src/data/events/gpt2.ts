import type { TimelineEvent } from "../types";

export const ev_gpt2: TimelineEvent = {
  id: "gpt2",
  era: "pretrain",
  year: 2019,
  month: 2,
  dateLabel: "2019 年 2 月",
  title: "规模上来，零样本开始像样",
  technique: "GPT-2",
  tracks: ["model", "turn"],
  problem: "每个任务都微调一套模型，成本高且不通用。",
  summary: "更大的自回归语言模型在未微调时也能完成多种文本任务，引发「太大是否该发布」的讨论。",
  background: "GPT-1 验证了生成式预训练；数据与参数继续放大。",
  method: "Transformer 解码器，下一词预测，扩大参数与语料。",
  impact: "把「提示」推到前台，为指令微调与对话产品做了铺垫。",
  people: [{ name: "OpenAI GPT-2 团队", role: "发布方" }],
  sources: [
    {
      kind: "report",
      title: "Language Models are Unsupervised Multitask Learners",
      outlet: "OpenAI",
      year: 2019,
    },
  ],
};
