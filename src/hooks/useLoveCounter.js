import { useEffect, useState } from "react";

const toDurationParts = (startDate, endDate) => {
  if (endDate < startDate) {
    return { years: 0, months: 0, days: 0, hours: 0, minutes: 0 };
  }

  let years = endDate.getFullYear() - startDate.getFullYear();
  let afterYears = new Date(startDate);
  afterYears.setFullYear(startDate.getFullYear() + years);

  if (afterYears > endDate) {
    years -= 1;
    afterYears = new Date(startDate);
    afterYears.setFullYear(startDate.getFullYear() + years);
  }

  let months =
    (endDate.getFullYear() - afterYears.getFullYear()) * 12 +
    endDate.getMonth() -
    afterYears.getMonth();
  let afterMonths = new Date(afterYears);
  afterMonths.setMonth(afterMonths.getMonth() + months);

  if (afterMonths > endDate) {
    months -= 1;
    afterMonths = new Date(afterYears);
    afterMonths.setMonth(afterMonths.getMonth() + months);
  }

  const remainingMs = endDate.getTime() - afterMonths.getTime();
  const days = Math.floor(remainingMs / 86400000);
  const hours = Math.floor((remainingMs % 86400000) / 3600000);
  const minutes = Math.floor((remainingMs % 3600000) / 60000);

  return { years, months, days, hours, minutes };
};

export function useLoveCounter(weddingDate) {
  const [duration, setDuration] = useState(() =>
    toDurationParts(weddingDate, new Date())
  );

  useEffect(() => {
    const updateDuration = () => setDuration(toDurationParts(weddingDate, new Date()));
    const intervalId = window.setInterval(updateDuration, 1000);

    return () => window.clearInterval(intervalId);
  }, [weddingDate]);

  return duration;
}
