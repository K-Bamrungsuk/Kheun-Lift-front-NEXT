// shortcut: fixed to Thai time, show the date in the viewer's zone if users abroad join.
export const formatLiftDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Bangkok",
  });

const formatLiftTime = (iso: string) =>
  new Date(iso).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Bangkok",
  });

export const formatLiftDateTime = (iso: string) =>
  `${formatLiftDate(iso)} · ${formatLiftTime(iso)}`;
