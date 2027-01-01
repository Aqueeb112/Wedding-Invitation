export function muslimWeddingEventsFromConfig(config) {
  return [
    {
      number: "01",
      type: "THE NIKAH",
      date: config.weddingDateLabel,
      time: config.nikahTime,
      place: config.nikahVenue,
    },
    {
      number: "02",
      type: "DUA & DINNER",
      date: config.walimaDate,
      time: config.walimaTime,
      place: config.walimaVenue,
    },
  ];
}