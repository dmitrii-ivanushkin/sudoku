import { format, isBefore } from "date-fns";

export const isDayCompleted = (day: number): boolean => {
  // TODO
  if (day % 2 === 0) return true;
  return false;
};

export const isDayBeforeToday = (
  day: number,
  month: number,
  year: number,
  today: Date,
): boolean => {
  const constructedDay = new Date(year, month, day);
  return isBefore(constructedDay, today);
};

export const isDayToday = (day: number, today: Date): boolean => {
  return String(day) === format(today, "dd");
};
