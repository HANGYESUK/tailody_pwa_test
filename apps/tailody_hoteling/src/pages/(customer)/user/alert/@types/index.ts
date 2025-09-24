export interface Alert {
  id: string;
  type: "count" | "timeline";
  startTime: string;
  endTime?: string;
  duration?: string;
  note?: string;
  manager: string;
  status: "play" | "walk" | "training" | "snack";
}
