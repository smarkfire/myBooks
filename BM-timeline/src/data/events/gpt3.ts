import type { TimelineEvent } from "../types";

export const ev_gpt3: TimelineEvent = {
  id: "gpt3",
  era: "pretrain",
  year: 2020,
  month: 5,
  dateLabel: "2020 年 5–6 月",
  title: "上下文里学会新任务",
  technique: "GPT-3 / 上下文学习",
  tracks: ["model", "turn"],
  problem: "没有微调通道时，模型能不能只靠提示里的例子完成新任务？",
  summary: "千亿级参数模型展示 few-shot 能力：在提示中放几个例子，就能切换任务。",
  background: "缩放定律开始被系统测量；算力与数据继续堆叠。",
  method: "自回归预训练 + 提示中的示例（in-context learning）。",
  impact: "API 化大模型成为产品形态；「提示工程」成为新工种。",
  people: [{ name: "OpenAI GPT-3 团队", role: "发布方" }],
  sources: [
    {
      kind: "paper",
      title: "Language Models are Few-Shot Learners",
      outlet: "NeurIPS",
      year: 2020,
    },
  ],
};
