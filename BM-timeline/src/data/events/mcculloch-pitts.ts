import type { TimelineEvent } from "../types";

export const ev_mcculloch_pitts: TimelineEvent = {
  id: "mcculloch-pitts",
  era: "ask",
  year: 1943,
  month: 1,
  dateLabel: "1943 年",
  title: "把神经元写成逻辑门",
  technique: "McCulloch–Pitts 神经元模型",
  tracks: ["root"],
  problem: "大脑里的计算能不能用离散逻辑来描述？",
  summary: "把神经元抽象成开关，用命题逻辑组合，给后来的网络模型一个起点。",
  background: "二战前后，神经生理学与数理逻辑开始交汇。人们想知道「思考」是否可以形式化。",
  method: "用阈值与布尔连接描述兴奋与抑制，构成可计算的网络单元。",
  impact: "后来的感知机、多层网络都沿这条抽象继续走，尽管真实神经元远比开关复杂。",
  people: [
    { name: "Warren McCulloch", role: "神经生理学家" },
    { name: "Walter Pitts", role: "逻辑学家" },
  ],
  sources: [
    {
      kind: "paper",
      title: "A Logical Calculus of the Ideas Immanent in Nervous Activity",
      outlet: "Bulletin of Mathematical Biophysics",
      year: 1943,
    },
  ],
};
