"use client";
import React from "react";

const SummaryCard = () => {
  return (
    <aside className="w-full lg:w-80 lg:sticky top-24 self-start">
      <div className="bg-white dark:bg-background-dark rounded-xl border border-[#cfdbe7] dark:border-gray-700 p-6 space-y-4">
        <h3 className="text-lg font-bold">Housing Summary</h3>
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-[#4c739a] dark:text-gray-400">
              Mortgage/Rent
            </span>
            <span>$900,000</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[#4c739a] dark:text-gray-400">
              Utilities
            </span>
            <span>$108,000</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[#4c739a] dark:text-gray-400">
              Property Tax
            </span>
            <span>$144,000</span>
          </div>
        </div>
        <div className="border-t border-[#cfdbe7] dark:border-gray-700 pt-4 mt-4">
          <div className="flex justify-between font-bold">
            <span>Estimated Lifetime Cost</span>
            <span>$1,152,000</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default SummaryCard;
