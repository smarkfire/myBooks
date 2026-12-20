import type { TimelineEvent } from "../types";

export const ev_cowork: TimelineEvent = {
  id: "cowork",
  era: "act",
  year: 2026,
  month: 1,
  dateLabel: "2026 年 1 月",
  title: "代理走进桌面协作",
  technique: "Claude Cowork 等桌面代理",
  tracks: ["agent"],
  problem: "网页代理够不着本地文件与日常应用栈。",
  summary: "桌面级协作代理把文件、窗口与多步骤任务放进同一工作流。",
  background: "浏览器代理验证需求后，下一跳是操作系统级权限与场景。",
  method: "本地权限沙箱 + 多应用编排 + 人在回路确认。",
  impact: "「帮我做完这件事」从网页表单扩展到真实办公桌面。",
  people: [{ name: "Anthropic 等", role: "产品方向推动者" }],
  sources: [
    {
      kind: "news",
      title: "Claude Cowork 相关产品公告",
      outlet: "Anthropic",
      year: 2026,
    },
  ],
};
