import type { Equipment } from "./equipment";
 
export type Purpose = "course" | "project" | "event";

export type BorrowItem = { 
  equipment: Equipment; 
  quantity: number 
};

export type BorrowSlip = { 
  code: string; 
  items: BorrowItem[]; 
  days: number; 
  purpose: Purpose; 
  detail?: string; 
  summary: string 
};

export type BorrowStatus = "pending" | "approved" | "ready";