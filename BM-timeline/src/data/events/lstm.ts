import type { TimelineEvent } from "../types";

export const ev_lstm: TimelineEvent = {
  id: "lstm",
  era: "stat",
  year: 1997,
  month: 1,
  dateLabel: "1997 年",
  title: "让循环网络记住更久",
  technique: "LSTM",
  tracks: ["learn", "model"],
  problem: "序列一长，梯度就消失，循环网络学不动远距离依赖。",
  summary: "Hochreiter 与 Schmidhuber 用门控单元保护记忆，序列建模能力显著提升。",
  background: "语音、文本都是变长序列，简单 RNN 难以撑起长程关系。",
  method: "输入门、遗忘门、输出门控制细胞状态的读写。",
  impact: "在 Transformer 出现前，是语音识别与机器翻译的主力骨架之一。",
  people: [
    { name: "Sepp Hochreiter", role: "作者" },
    { name: "Jürgen Schmidhuber", role: "作者" },
  ],
  sources: [
    {
      kind: "paper",
      title: "Long Short-Term Memory",
      outlet: "Neural Computation",
      year: 1997,
    },
  ],
};
