import { DayOfWeek } from "../enums/day-of-week.enum";

export interface IDoctorSchedule {
  id: number;
  doctorId: number;
  dayOfWeek: DayOfWeek;
  startTime: string;
  endTime: string;
  slotDuration: number;
  isActive: boolean;
}