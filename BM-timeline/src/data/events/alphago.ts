import type { TimelineEvent } from "../types";

export const ev_alphago: TimelineEvent = {
  id: "alphago",
  era: "deep",
  year: 2016,
  month: 3,
  dateLabel: "2016 年 3 月",
  title: "搜索遇上深度价值网络",
  technique: "AlphaGo",
  tracks: ["agent", "turn"],
  problem: "围棋分支极大，纯搜索或纯学习都不够。",
  summary: "深度网络评估局面与选点，配合蒙特卡洛树搜索，击败李世石。",
  background: "围棋长期被视为人类直觉的堡垒；算力与深度学习改变了局面。",
  method: "策略网络、价值网络与 MCTS 结合；后续版本走向自对弈。",
  impact: "公众对 AI 能力的预期跃升；强化学习与规划重新进入聚光灯。",
  people: [
    { name: "David Silver", role: "研究负责人之一" },
    { name: "Demis Hassabis", role: "DeepMind 联合创始人" },
  ],
  sources: [
    {
      kind: "paper",
      title: "Mastering the game of Go with deep neural networks and tree search",
      outlet: "Nature",
      year: 2016,
    },
  ],
};
