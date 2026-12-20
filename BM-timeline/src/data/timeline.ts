export type {
  TrackId,
  SourceKind,
  Source,
  Person,
  TimelineEvent,
  Era,
} from "./types";
export { TRACKS, ERAS, trackLabel } from "./types";
import type { TimelineEvent } from "./types";
import { EVENTS_A } from "./events-a";
import { EVENTS_B } from "./events-b";
import { EVENTS_C } from "./events-c";
import { EVENTS_D } from "./events-d";

export const EVENTS: TimelineEvent[] = [
  ...EVENTS_A,
  ...EVENTS_B,
  ...EVENTS_C,
  ...EVENTS_D,
];
