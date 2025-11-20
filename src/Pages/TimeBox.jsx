import React from "react";

const TimeBox = ({ title, subtitle }) => {
  return (
    <div className="flex flex-col items-center">
      <div className="w-24 h-24 bg-orange-400 rounded-2xl flex items-center justify-center shadow-lg">
        <p className="text-3xl font-bold text-[white]">{title}</p>
      </div>

      <p className="text-gray-600">{subtitle}</p>
    </div>
  );
};

export default TimeBox;
