import type { TimelineEvent } from "../types";

export const ev_turing_test: TimelineEvent = {
  id: "turing-test",
  era: "ask",
  year: 1950,
  month: 10,
  dateLabel: "1950 年 10 月",
  title: "不谈心灵，只谈对话",
  technique: "图灵测试 / 模仿游戏",
  tracks: ["root"],
  problem: "机器能不能思考？这个问题本身含混不清。",
  summary: "图灵把问题改写成：机器能否在对话中让人分不清对方是人还是机器。",
  background: "战后计算装置刚刚可用。哲学争论多，可操作的判据少。",
  method: "用对话表现代替对「意识」的定义，把智能问题变成可观察的行为问题。",
  impact: "此后公众常把「像人一样说话」当成智能。2022 年后的对话模型让这个测试既太容易通过，又太不够用。",
  people: [{ name: "Alan Turing", role: "提出模仿游戏" }],
  sources: [
    {
      kind: "paper",
      title: "Computing Machinery and Intelligence",
      outlet: "Mind",
      year: 1950,
      url: "https://academic.oup.com/mind/article/LIX/236/433/986238",
    },
  ],
};
