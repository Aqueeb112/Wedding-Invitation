export function getCountdownParts(isoDateString, now = Date.now()) {
  const target = new Date(isoDateString).getTime();
  if (Number.isNaN(target)) {
    return { valid: false, expired: false, parts: null };
  }

  const distance = target - now;
  if (distance <= 0) {
    return {
      valid: true,
      expired: true,
      parts: { days: 0, hours: 0, minutes: 0, seconds: 0 },
    };
  }

  return {
    valid: true,
    expired: false,
    parts: {
      days: Math.floor(distance / 86400000),
      hours: Math.floor((distance % 86400000) / 3600000),
      minutes: Math.floor((distance % 3600000) / 60000),
      seconds: Math.floor((distance % 60000) / 1000),
    },
  };
}

export function padCountdownUnit(value) {
  return String(value).padStart(2, "0");
}