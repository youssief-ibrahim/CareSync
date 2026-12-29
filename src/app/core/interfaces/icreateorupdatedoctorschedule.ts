import { DayOfWeek } from "../enums/day-of-week.enum";

export interface ICreateOrUpdateDoctorSchedule {
  doctorId: number;
  dayOfWeek: DayOfWeek;
  startTime: string;
  endTime: string;
  slotDuration: number;
  isActive: boolean;
}