import type { TimelineEvent } from "../types";

export const ev_alexnet: TimelineEvent = {
  id: "alexnet",
  era: "deep",
  year: 2012,
  month: 9,
  dateLabel: "2012 年 9 月",
  title: "深度卷积一举拉开差距",
  technique: "AlexNet",
  tracks: ["learn", "model", "turn"],
  problem: "ImageNet 上的物体识别，传统特征工程卡住了。",
  summary: "Krizhevsky 等人用深度卷积网络 + GPU 训练，把错误率大幅压低，引爆深度学习。",
  background: "数据有了（ImageNet），算力有了（CUDA GPU），算法也有了（ReLU、Dropout）。",
  method: "多层卷积与全连接，在 GPU 上大规模训练。",
  impact: "感知任务全面转向深度网络；「深度学习」成为产业关键词。",
  people: [
    { name: "Alex Krizhevsky", role: "主要作者" },
    { name: "Ilya Sutskever", role: "作者" },
    { name: "Geoffrey Hinton", role: "作者" },
  ],
  sources: [
    {
      kind: "paper",
      title: "ImageNet Classification with Deep Convolutional Neural Networks",
      outlet: "NeurIPS",
      year: 2012,
    },
  ],
};
