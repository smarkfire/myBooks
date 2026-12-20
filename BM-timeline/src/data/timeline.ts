import type { TrackId, TimelineEvent, Era, Source, Person, SourceKind } from "./timeline-part1";
export type { TrackId, TimelineEvent, Era, Source, Person, SourceKind };
export { TRACKS, ERAS, trackLabel } from "./timeline-part1";
import { EVENTS_PART1 } from "./timeline-part1";
import { EVENTS_PART2 } from "./timeline-part2";
export const EVENTS: TimelineEvent[] = [...EVENTS_PART1, ...EVENTS_PART2];
