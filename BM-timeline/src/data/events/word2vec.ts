import type { TimelineEvent } from "../types";

export const ev_word2vec: TimelineEvent = {
  id: "word2vec",
  era: "deep",
  year: 2013,
  month: 1,
  dateLabel: "2013 年",
  title: "词变成可运算的向量",
  technique: "Word2Vec",
  tracks: ["model"],
  problem: "离散的词 ID 之间没有几何关系，难做语义运算。",
  summary: "Mikolov 等人用浅层网络从上下文预测学词向量，「国王−男人+女人≈女王」一类类比可用。",
  background: "分布式语义思想已久，大规模高效训练把表示真正用起来。",
  method: "Skip-gram / CBOW，在大语料上学习稠密词嵌入。",
  impact: "为后来的句向量、预训练语言模型铺了路。",
  people: [{ name: "Tomas Mikolov", role: "主要作者" }],
  sources: [
    {
      kind: "paper",
      title: "Efficient Estimation of Word Representations in Vector Space",
      outlet: "arXiv",
      year: 2013,
    },
  ],
};
