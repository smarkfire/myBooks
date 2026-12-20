export type TrackId = "root" | "learn" | "model" | "agent" | "turn";

export type SourceKind = "paper" | "news" | "report";

export type Source = {
  kind: SourceKind;
  title: string;
  outlet: string;
  year: number;
  url?: string;
};

export type Person = {
  name: string;
  role: string;
};

export type TimelineEvent = {
  id: string;
  era: string;
  year: number;
  month: number;
  dateLabel: string;
  title: string;
  technique: string;
  tracks: TrackId[];
  problem: string;
  summary: string;
  background: string;
  method: string;
  impact: string;
  people: Person[];
  sources: Source[];
  seeAlso?: string[];
};

export type Era = {
  id: string;
  label: string;
  years: string;
  blurb: string;
};

export const TRACKS: { id: TrackId | "all"; label: string }[] = [
  { id: "all", label: "全部" },
  { id: "root", label: "奠基" },
  { id: "learn", label: "学习算法" },
  { id: "model", label: "大模型" },
  { id: "agent", label: "智能体" },
  { id: "turn", label: "转折" },
];

export const ERAS: Era[] = [
  {
    id: "ask",
    label: "把问题说清楚",
    years: "1943–1956",
    blurb: "先定义什么叫智能，再决定用什么机器去逼近它。",
  },
  {
    id: "symbol",
    label: "规则与搜索",
    years: "1957–1969",
    blurb: "用符号和搜索树表达知识，机器开始下棋、证明定理。",
  },
  {
    id: "expert",
    label: "知识工程与寒冬",
    years: "1970–1986",
    blurb: "专家系统落地又撞墙；资金退潮，研究被迫换题。",
  },
  {
    id: "stat",
    label: "从数据里学",
    years: "1992–2011",
    blurb: "统计学习压过手工规则，反向传播和序列模型悄悄铺路。",
  },
  {
    id: "deep",
    label: "深度学习",
    years: "2012–2016",
    blurb: "算力、数据和卷积叠在一起，感知任务突然可用。",
  },
  {
    id: "pretrain",
    label: "预训练",
    years: "2017–2020",
    blurb: "丢掉循环，只留注意力；先在海量文本上学会表示，再迁移。",
  },
  {
    id: "chat",
    label: "对话与对齐",
    years: "2022–2023",
    blurb: "模型学会听指令，然后走出实验室。开放权重与任务循环同时出现。",
  },
  {
    id: "act",
    label: "推理与行动",
    years: "2024–2026",
    blurb: "把算力花在答题时，让模型使用工具、屏幕和代码。一次回答，开始变成一段工作。",
  },
];

export function trackLabel(id: TrackId): string {
  return TRACKS.find((t) => t.id === id)?.label ?? id;
}
