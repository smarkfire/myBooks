import type { TimelineEvent } from "../types";

export const ev_gpt4: TimelineEvent = {
  id: "gpt4",
  era: "chat",
  year: 2023,
  month: 3,
  dateLabel: "2023 年 3 月",
  title: "多模态与更强推理进入产品",
  technique: "GPT-4",
  tracks: ["model"],
  problem: "纯文本接口无法覆盖图表、截图与复杂专业考试。",
  summary: "GPT-4 在多项专业与学术基准上显著提升，并逐步支持图像输入。",
  background: "ChatGPT 证明需求后，下一跳是能力与模态。",
  method: "更大规模训练与对齐，产品侧分阶段开放能力。",
  impact: "企业开始认真评估替换部分知识工作；评测与安全研究同步升温。",
  people: [{ name: "OpenAI", role: "发布方" }],
  sources: [
    {
      kind: "report",
      title: "GPT-4 Technical Report",
      outlet: "OpenAI",
      year: 2023,
    },
  ],
};
