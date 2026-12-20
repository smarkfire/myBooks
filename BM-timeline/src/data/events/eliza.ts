import type { TimelineEvent } from "../types";

export const ev_eliza: TimelineEvent = {
  id: "eliza",
  era: "symbol",
  year: 1966,
  month: 1,
  dateLabel: "1966 年",
  title: "用脚本假装理解",
  technique: "ELIZA",
  tracks: ["agent", "turn"],
  problem: "人机对话能不能先用模式匹配撑起来？",
  summary: "Weizenbaum 的 ELIZA 用改写规则扮演心理咨询师，许多人误以为机器懂了自己。",
  background: "自然语言处理还没有统计模型，规则系统是主流。",
  method: "关键词触发的模板改写，几乎不建模世界知识。",
  impact: "暴露了「表面流畅」与「真正理解」的鸿沟，也预示了后来对话产品的伦理问题。",
  people: [{ name: "Joseph Weizenbaum", role: "作者" }],
  sources: [
    {
      kind: "paper",
      title: "ELIZA — A Computer Program for the Study of Natural Language Communication Between Man and Machine",
      outlet: "Communications of the ACM",
      year: 1966,
    },
  ],
};
