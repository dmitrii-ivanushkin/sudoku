import { format, isBefore } from "date-fns";

export const isDayCompleted = (day: number) => {
  // TODO
  if (day % 2 === 0) return true;
  return false;
};

export const isDayBeforeToday = (
  day: number,
  month: number,
  year: number,
  today: Date,
) => {
  const constructedDay = new Date(year, month, day);
  return isBefore(constructedDay, today);
};

export const isDayToday = (day: number, today: Date) => {
  return String(day) === format(today, "dd");
};
