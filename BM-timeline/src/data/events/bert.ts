import type { TimelineEvent } from "../types";

export const ev_bert: TimelineEvent = {
  id: "bert",
  era: "pretrain",
  year: 2018,
  month: 10,
  dateLabel: "2018 年 10 月",
  title: "双向上下文预训练",
  technique: "BERT",
  tracks: ["model"],
  problem: "词向量是静态的，同一词在不同句子里含义不同。",
  summary: "用掩码语言模型在双向上下文中预训练，再微调到各类 NLP 任务。",
  background: "ELMo、ULMFiT 等已显示预训练有用；Transformer 编码器适合双向上下文。",
  method: "Masked LM + Next Sentence Prediction，然后任务微调。",
  impact: "「预训练 + 微调」成为 NLP 默认范式，刷榜时代开启。",
  people: [
    { name: "Jacob Devlin", role: "主要作者" },
  ],
  sources: [
    {
      kind: "paper",
      title: "BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding",
      outlet: "NAACL",
      year: 2019,
    },
  ],
};
