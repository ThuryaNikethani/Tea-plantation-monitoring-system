export type CalendarEventType = "harvest" | "fertilizer" | "pruning" | "dolomite" | "foliar";

export interface CalendarEvent {
  id: string;
  offsetDays: number;
  type: CalendarEventType;
  regionId: string;
}

export const calendarEvents: CalendarEvent[] = [
  { id: "ce1", offsetDays: -8, type: "pruning", regionId: "nuwaraeliya" },
  { id: "ce2", offsetDays: -3, type: "harvest", regionId: "neluwa" },
  { id: "ce3", offsetDays: 2, type: "harvest", regionId: "pitigala" },
  { id: "ce4", offsetDays: 5, type: "fertilizer", regionId: "elpitiya" },
  { id: "ce5", offsetDays: 9, type: "pruning", regionId: "deniyaya" },
  { id: "ce6", offsetDays: 11, type: "harvest", regionId: "deniyaya" },
  { id: "ce7", offsetDays: 14, type: "dolomite", regionId: "ratnapura" },
  { id: "ce8", offsetDays: 18, type: "foliar", regionId: "nuwaraeliya" },
  { id: "ce9", offsetDays: 22, type: "harvest", regionId: "elpitiya" },
  { id: "ce10", offsetDays: 27, type: "fertilizer", regionId: "pitigala" },
];
