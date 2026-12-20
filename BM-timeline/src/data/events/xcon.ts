import type { TimelineEvent } from "../types";

export const ev_xcon: TimelineEvent = {
  id: "xcon",
  era: "expert",
  year: 1980,
  month: 1,
  dateLabel: "约 1980 年",
  title: "专家系统开始赚钱",
  technique: "XCON / R1",
  tracks: ["agent", "turn"],
  problem: "配置复杂产品时，专家知识能不能固化成规则？",
  summary: "DEC 的 XCON 用数千条规则配置 VAX 订单，是专家系统商业化的标杆。",
  background: "符号 AI 把「智能」等同于可陈述的专家知识。",
  method: "产生式规则 + 工作记忆，由知识工程师手工录入。",
  impact: "证明窄域规则有价值，也暴露维护成本：知识一变，规则库就脆。",
  people: [
    { name: "John McDermott", role: "主要开发者" },
  ],
  sources: [
    {
      kind: "report",
      title: "R1: A Rule-Based Configurer of Computer Systems",
      outlet: "Artificial Intelligence",
      year: 1982,
    },
  ],
};
