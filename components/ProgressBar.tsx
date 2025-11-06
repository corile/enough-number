"use client";
import React from "react";

const ProgressBar = () => {
  return (
    <div className="flex flex-col gap-6 p-4">
      <div className="flex gap-6 justify-between items-center">
        <p className="text-base font-medium leading-normal">Overall Progress</p>
        <p className="text-sm font-normal leading-normal">25%</p>
      </div>
      <div className="rounded-full bg-[#cfdbe7] dark:bg-gray-700 h-2">
        <div
          className="h-2 rounded-full bg-primary"
          style={{ width: "25%" }}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;
