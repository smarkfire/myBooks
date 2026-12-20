import type { TimelineEvent } from "../types";

export const ev_attention: TimelineEvent = {
  id: "attention",
  era: "deep",
  year: 2015,
  month: 1,
  dateLabel: "2014–2015 年",
  title: "生成时再看一眼源句",
  technique: "注意力机制（Bahdanau 等）",
  tracks: ["model", "learn"],
  problem: "把整句压成一个向量，长句信息会丢。",
  summary: "解码每一步对源端隐状态加权求和，翻译质量明显提升。",
  background: "Seq2Seq 的固定向量瓶颈在长句上尤其明显。",
  method: "对齐分数 → 软注意力权重 → 上下文向量。",
  impact: "注意力成为序列模型的标配，并直接通向「只靠注意力」的 Transformer。",
  people: [
    { name: "Dzmitry Bahdanau", role: "作者" },
    { name: "Kyunghyun Cho", role: "作者" },
    { name: "Yoshua Bengio", role: "作者" },
  ],
  sources: [
    {
      kind: "paper",
      title: "Neural Machine Translation by Jointly Learning to Align and Translate",
      outlet: "ICLR",
      year: 2015,
    },
  ],
};
