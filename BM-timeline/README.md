# BM-timeline

脉络：人工智能、大模型与智能体的发展时间轴。按「要解决什么问题」排列，点开节点查看背景、人物、做法、影响，以及对应的论文、新闻和报道。

## 本地运行

```bash
npm install
npm run dev
```

浏览器打开 http://127.0.0.1:8080 。

## 构建

```bash
npm run build
npm run preview
```

## 说明

- 技术栈：Vite + React + TypeScript
- 主数据：`src/data/timeline.ts`
- 界面：`src/components/TimelineView.tsx`（筛选、搜索、年代导航、点击气泡）
- 时间跨度：1943–2026；2026 年节点归在「推理与行动」，不另起一章
