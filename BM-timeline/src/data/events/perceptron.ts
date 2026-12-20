import type { TimelineEvent } from "../types";

export const ev_perceptron: TimelineEvent = {
  id: "perceptron",
  era: "symbol",
  year: 1958,
  month: 1,
  dateLabel: "1958 年前后",
  title: "能学习的线性分类器",
  technique: "感知机",
  tracks: ["root", "learn"],
  problem: "网络权重能不能从例子里自动调出来？",
  summary: "Rosenblatt 的感知机用误差修正规则训练单层权重，在硬件上演示模式识别。",
  background: "麦克洛克–皮茨给出了单元，但没有系统的学习算法。",
  method: "线性阈值单元 + 有监督的权重更新；可证明在线性可分时收敛。",
  impact: "掀起第一波神经网络热潮。后来对多层与非线性的局限被放大，助推了符号派主导的年代。",
  people: [{ name: "Frank Rosenblatt", role: "提出感知机" }],
  sources: [
    {
      kind: "paper",
      title: "The Perceptron: A Probabilistic Model for Information Storage and Organization in the Brain",
      outlet: "Psychological Review",
      year: 1958,
    },
  ],
};
