import type { TimelineEvent } from "../types";

export const ev_dartmouth: TimelineEvent = {
  id: "dartmouth",
  era: "ask",
  year: 1956,
  month: 6,
  dateLabel: "1956 年夏",
  title: "给这门学问起了名字",
  technique: "达特茅斯会议与「人工智能」",
  tracks: ["root", "turn"],
  problem: "分散在逻辑、神经与工程里的想法，需要一个共同名称与议程。",
  summary: "达特茅斯夏季研究计划把「人工智能」写进提案，领域正式开张。",
  background: "符号逻辑、控制论与早期计算机研究并行，缺少统一旗帜。",
  method: "以研讨会形式集中讨论「机器如何模拟智能的每个方面」。",
  impact: "名称定下后，资金、课程与期望随之而来，也埋下了过度承诺的种子。",
  people: [
    { name: "John McCarthy", role: "倡议与命名" },
    { name: "Marvin Minsky", role: "联合组织者" },
    { name: "Claude Shannon", role: "联合组织者" },
    { name: "Nathaniel Rochester", role: "联合组织者" },
  ],
  sources: [
    {
      kind: "report",
      title: "A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence",
      outlet: "Dartmouth",
      year: 1955,
    },
  ],
};
