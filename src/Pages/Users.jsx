import { useEffect, useState } from "react";
import TimeBox from "./TimeBox";

const Users = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const eventDate = new Date("2025-12-25T00:00:00");

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const event = eventDate.getTime();

      const differece = event - now;

      if (differece <= 0) {
        clearInterval(timer);
        return;
      }

      const days = Math.floor(differece / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (differece % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((differece % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((differece % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  });
  return (
    <div>
      <h2 className="text-amber-800 text-2xl font-bold mb-2 animate-bounce">
        ChristMas🧑‍🎄❄️ is in:
      </h2>

      <div className="flex gap-8">
        <TimeBox title={timeLeft.days} subtitle="Days" />
        <TimeBox title={timeLeft.hours} subtitle="Hours" />
        <TimeBox title={timeLeft.minutes} subtitle="Minutes" />
        <TimeBox title={timeLeft.seconds} subtitle="Seconds" />
      </div>
    </div>
  );
};

export default Users;
