import { useEffect, useMemo, useState } from "react";
import {
  ERAS,
  EVENTS,
  TRACKS,
  trackLabel,
  type TimelineEvent,
  type TrackId,
} from "../data/timeline";

function Bubble({
  event,
  onClose,
  onOpen,
}: {
  event: TimelineEvent;
  onClose: () => void;
  onOpen: (id: string) => void;
}) {
  return (
    <div className="bubble" id={`bubble-${event.id}`} role="region" aria-label={`${event.title} 详情`}>
      <section className="bubble-section">
        <h3>技术</h3>
        <p>{event.technique}</p>
      </section>
      <section className="bubble-section">
        <h3>要解决的问题</h3>
        <p>{event.problem}</p>
      </section>
      <section className="bubble-section">
        <h3>历史背景</h3>
        <p>{event.background}</p>
      </section>
      <section className="bubble-section">
        <h3>做法</h3>
        <p>{event.method}</p>
      </section>
      <section className="bubble-section">
        <h3>影响</h3>
        <p>{event.impact}</p>
      </section>
      <section className="bubble-section">
        <h3>关键人物</h3>
        <div className="people">
          {event.people.map((person) => (
            <div className="person" key={person.name}>
              <strong>{person.name}</strong> <span>{person.role}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="bubble-section sources">
        <h3>论文 · 新闻 · 报道</h3>
        <ul>
          {event.sources.map((source) => (
            <li key={`${source.title}-${source.year}`}>
              [{source.kind === "paper" ? "论文" : source.kind === "news" ? "新闻" : "报告"}]{" "}
              {source.url ? (
                <a href={source.url} target="_blank" rel="noreferrer">
                  {source.title}
                </a>
              ) : (
                source.title
              )}{" "}
              — {source.outlet}（{source.year}）
            </li>
          ))}
        </ul>
      </section>
      {event.seeAlso && event.seeAlso.length > 0 ? (
        <section className="bubble-section">
          <h3>相关节点</h3>
          <div className="bubble-actions">
            {event.seeAlso.map((id) => {
              const target = EVENTS.find((item) => item.id === id);
              if (!target) return null;
              return (
                <button key={id} type="button" className="ghost" onClick={() => onOpen(id)}>
                  {target.title}
                </button>
              );
            })}
          </div>
        </section>
      ) : null}
      <div className="bubble-actions">
        <button type="button" className="ghost" onClick={onClose}>
          收起气泡
        </button>
      </div>
    </div>
  );
}

export function TimelineView() {
  const [track, setTrack] = useState<TrackId | "all">("all");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EVENTS.filter((event) => {
      if (track !== "all" && !event.tracks.includes(track)) return false;
      if (!q) return true;
      const hay = [
        event.title,
        event.technique,
        event.summary,
        event.problem,
        event.background,
        ...event.people.map((p) => p.name),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [track, query]);

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (hash.startsWith("event-")) {
      const id = hash.slice("event-".length);
      if (EVENTS.some((e) => e.id === id)) {
        setOpenId(id);
        requestAnimationFrame(() => {
          document.getElementById(`event-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    }
  }, []);

  useEffect(() => {
    if (openId) {
      window.history.replaceState(null, "", `#event-${openId}`);
    }
  }, [openId]);

  function toggle(id: string) {
    setOpenId((current) => {
      const next = current === id ? null : id;
      if (next) {
        requestAnimationFrame(() => {
          document.getElementById(`event-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
      return next;
    });
  }

  function openEvent(id: string) {
    setOpenId(id);
    requestAnimationFrame(() => {
      document.getElementById(`event-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  return (
    <div className="page">
      <header className="hero">
        <div className="hero-inner">
          <p className="eyebrow">1943 — 2026</p>
          <h1>脉络</h1>
          <p className="lead">
            人工智能、大模型与智能体，按它们要解决的问题往下读。点开时间轴上的节点，气泡里是背景、人物、做法、影响，以及对应的论文、新闻与报道。
          </p>
        </div>
      </header>

      <div className="filters">
        <div className="filters-inner">
          <input
            className="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索：Transformer、李世石、强化学习…"
            aria-label="搜索节点"
          />
          <div className="chips" role="toolbar" aria-label="线索筛选">
            {TRACKS.map((item) => {
              const active = track === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={"chip" + (active ? " active" : "")}
                  onClick={() => setTrack(item.id)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <p className="meta">
            显示 {visible.length} / {EVENTS.length} 个节点
            {openId ? " · 再次点击可收起气泡" : " · 点击节点展开"}
          </p>
        </div>
      </div>

      <nav className="era-nav" aria-label="年代">
        {ERAS.map((era) => {
          const count = visible.filter((event) => event.era === era.id).length;
          if (count === 0) return null;
          return (
            <a key={era.id} className="era-link" href={`#era-${era.id}`}>
              {era.years}
            </a>
          );
        })}
      </nav>

      <main className="main">
        {visible.length === 0 ? (
          <p className="empty">没有对得上的节点。试试 Transformer、李世石，或强化学习。</p>
        ) : null}

        {ERAS.map((era) => {
          const events = visible.filter((event) => event.era === era.id);
          if (events.length === 0) return null;
          return (
            <section key={era.id} id={`era-${era.id}`} className="era-block">
              <div className="era-head">
                <h2>{era.label}</h2>
                <p className="era-blurb">
                  <span>{era.years}</span>
                  <span className="sep">/</span>
                  {era.blurb}
                </p>
              </div>
              <ol className="event-list">
                {events.map((event) => {
                  const open = openId === event.id;
                  return (
                    <li className="event" id={`event-${event.id}`} key={event.id}>
                      <div className="year">
                        <time>{event.year}</time>
                      </div>
                      <div className="rail" aria-hidden="true">
                        <span className={"dot" + (open ? " open" : "")} />
                      </div>
                      <div className="event-body">
                        <button
                          type="button"
                          className={"card" + (open ? " open" : "")}
                          aria-expanded={open}
                          aria-controls={`bubble-${event.id}`}
                          onClick={() => toggle(event.id)}
                        >
                          <span className="card-top">
                            <span className="date-label">{event.dateLabel}</span>
                            {event.tracks.map((item) => (
                              <span className="track-tag" key={item}>
                                {trackLabel(item)}
                              </span>
                            ))}
                          </span>
                          <span className="card-title">{event.title}</span>
                          <span className="card-summary">{event.summary}</span>
                          <span className="card-problem">
                            <span className="label">问题 · </span>
                            {event.problem}
                          </span>
                        </button>
                        {open ? (
                          <Bubble event={event} onClose={() => setOpenId(null)} onOpen={openEvent} />
                        ) : null}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}

        <footer className="footer">
          <p>
            日期取公开论文、比赛或产品发布日。更早的未发表草稿没有单独列成节点，但在气泡里会写明。生成模型（对抗网络、扩散与视频）是一条并行支线，不并进语言模型的直系。
          </p>
          <p>
            2026 年的节点仍写在「推理与行动」里，和 2024、2025 同一条线。中间的小版本号没有逐条收录。
          </p>
        </footer>
      </main>
    </div>
  );
}
