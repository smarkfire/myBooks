import type { TimelineEvent } from "../types";

export const ev_seq2seq: TimelineEvent = {
  id: "seq2seq",
  era: "deep",
  year: 2014,
  month: 9,
  dateLabel: "2014 年",
  title: "序列进，序列出",
  technique: "Seq2Seq",
  tracks: ["model"],
  problem: "翻译等任务输入输出都是变长序列，固定特征管不过来。",
  summary: "编码器把源句压成表示，解码器逐步生成目标句，端到端训练。",
  background: "统计机器翻译流水线复杂；神经网络开始直接吃原始序列。",
  method: "RNN 编码器–解码器，后来加上注意力缓解信息瓶颈。",
  impact: "机器翻译与对话生成的基本范式，直到被 Transformer 替换骨干。",
  people: [
    { name: "Ilya Sutskever", role: "作者" },
    { name: "Oriol Vinyals", role: "作者" },
    { name: "Quoc Le", role: "作者" },
  ],
  sources: [
    {
      kind: "paper",
      title: "Sequence to Sequence Learning with Neural Networks",
      outlet: "NeurIPS",
      year: 2014,
    },
  ],
};
