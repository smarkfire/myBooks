import type { TimelineEvent } from "../types";

export const ev_backprop: TimelineEvent = {
  id: "backprop",
  era: "stat",
  year: 1986,
  month: 10,
  dateLabel: "1986 年",
  title: "误差可以往回传",
  technique: "反向传播（广为人知）",
  tracks: ["learn"],
  problem: "多层网络的内部权重怎么调？",
  summary: "Rumelhart、Hinton、Williams 把反向传播讲清楚，多层感知机重新变得可训练。",
  background: "感知机之后，多层网络的学习曾被视为瓶颈；类似想法更早出现过，但未成主流工具。",
  method: "链式法则把输出误差分配到每一层参数，配合梯度下降。",
  impact: "为深度学习备好了算法底子，尽管还要等数据和算力。",
  people: [
    { name: "David Rumelhart", role: "作者" },
    { name: "Geoffrey Hinton", role: "作者" },
    { name: "Ronald Williams", role: "作者" },
  ],
  sources: [
    {
      kind: "paper",
      title: "Learning representations by back-propagating errors",
      outlet: "Nature",
      year: 1986,
      url: "https://www.nature.com/articles/323533a0",
    },
  ],
};
