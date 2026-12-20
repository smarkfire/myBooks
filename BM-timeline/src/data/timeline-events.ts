import type { TimelineEvent } from "./timeline-meta";
import { EVENTS_A } from "./timeline-events-a";
import { EVENTS_B } from "./timeline-events-b";

export const EVENTS: TimelineEvent[] = [...EVENTS_A, ...EVENTS_B];
