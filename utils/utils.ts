export const formatTime = (seconds: number) => {
  const totalSeconds = Math.floor(seconds);

  const days = Math.floor(totalSeconds / (24 * 3600));
  const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;

  return `${days}:${hours.toString().padStart(2, "0")}:${minutes
    .toString()
    .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
};


export function formatDays(date: Date) {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffSeconds = Math.floor(diffMs / 1000);
    const diffMinutes = Math.floor(diffSeconds / 60);
    const diffHours = Math.floor(diffMinutes / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffDays >= 1) {
        return diffDays === 1 ? "1 day ago" : `${diffDays} days ago`;
    } else if (diffHours >= 1) {
        return diffHours === 1 ? "1 hour ago" : `${diffHours} hours ago`;
    } else if (diffMinutes >= 1) {
        return diffMinutes === 1 ? "1 minute ago" : `${diffMinutes} minutes ago`;
    } else {
        return "Just now";
    }
}


export const convertToSeconds = (time: string): number => {
  const [days, hours, minutes, secs] = time.split(":").map(Number);

  return (
    days * 24 * 3600 +
    hours * 3600 +
    minutes * 60 +
    secs
  );
};


