"use client";
import React from "react";

const ActionButtons = () => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-4 mt-8 border-t border-[#cfdbe7] dark:border-gray-700">
      <button className="w-full sm:w-auto text-sm font-bold text-gray-600 dark:text-gray-300 px-6 py-2.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
        Save Progress
      </button>
      <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
        <button className="w-full sm:w-auto text-sm font-bold bg-primary/20 text-primary px-6 py-2.5 rounded-lg hover:bg-primary/30">
          Back
        </button>
        <button className="w-full sm:w-auto text-sm font-bold bg-primary text-white px-6 py-2.5 rounded-lg hover:bg-primary/90 flex items-center justify-center gap-2">
          <span>Next: Healthcare</span>
          <span className="material-symbols-outlined">arrow_forward</span>
        </button>
      </div>
    </div>
  );
};

export default ActionButtons;
