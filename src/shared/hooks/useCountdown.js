import { useEffect, useState } from "react";
import { getCountdownParts, padCountdownUnit } from "@core/utils/countdown.js";

export function useCountdown(isoDateString) {
  const [state, setState] = useState(() => {
    const result = getCountdownParts(isoDateString);
    return formatResult(result);
  });

  useEffect(() => {
    const tick = () => setState(formatResult(getCountdownParts(isoDateString)));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [isoDateString]);

  return state;
}

function formatResult(result) {
  if (!result.valid) {
    return {
      valid: false,
      expired: false,
      days: "--",
      hours: "--",
      minutes: "--",
      seconds: "--",
    };
  }

  if (result.expired) {
    return {
      valid: true,
      expired: true,
      days: "00",
      hours: "00",
      minutes: "00",
      seconds: "00",
    };
  }

  const { days, hours, minutes, seconds } = result.parts;
  return {
    valid: true,
    expired: false,
    days: padCountdownUnit(days),
    hours: padCountdownUnit(hours),
    minutes: padCountdownUnit(minutes),
    seconds: padCountdownUnit(seconds),
  };
}