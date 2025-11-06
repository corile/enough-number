"use client";
import React from "react";

const Header = () => {
  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-[#cfdbe7] dark:border-gray-700 px-6 md:px-10 lg:px-20 py-3 bg-background-light dark:bg-background-dark sticky top-0 z-20">
      <div className="flex items-center gap-4">
        <div className="size-6 text-primary">
          <svg
            fill="none"
            viewBox="0 0 48 48"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              clipRule="evenodd"
              d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z"
              fill="currentColor"
              fillRule="evenodd"
            ></path>
          </svg>
        </div>
        <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">
          Enough
        </h2>
      </div>
      <div className="flex flex-1 justify-end items-center gap-4 md:gap-8">
        <div className="hidden md:flex items-center gap-9">
          <a
            className="text-sm font-medium leading-normal hover:text-primary dark:hover:text-primary"
            href="#"
          >
            Dashboard
          </a>
          <a className="text-sm font-medium leading-normal text-primary" href="#">
            My Plan
          </a>
          <a
            className="text-sm font-medium leading-normal hover:text-primary dark:hover:text-primary"
            href="#"
          >
            Resources
          </a>
          <a
            className="text-sm font-medium leading-normal hover:text-primary dark:hover:text-primary"
            href="#"
          >
            Settings
          </a>
        </div>
        <button className="flex items-center justify-center rounded-lg h-10 w-10 bg-primary/20 hover:bg-primary/30 text-[#0d141b] dark:text-gray-200">
          <span className="material-symbols-outlined text-xl">
            notifications
          </span>
        </button>
        <div
          className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
          data-alt="User avatar"
          style={{
            backgroundImage:
              'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCR8ioG_IUlcQ78_GU1cBz39Y9DRd4LtxXd7CB8AXv06OwlwXEKl7z5dIA0WUlkKnFBUwHndVhu9CFS46DxcRtpDjE08ZeiOHLP6ohfHUiqQJUcwZ_cHUOQ0NptGmY7mjhuj_hU4DXUzINy3zqsjJQpJH5KvFpJm7s6b9afmRVeV0fbzbwUV68Rv1RCl2x0ed7SUyJZL-CdkeRW06kfE6Cz1ghi_ESQv57cOFZkwXHILXq6CxsA8wlJ0GQIsEcjo1LLc0zY3RFgMn1w")',
          }}
        ></div>
      </div>
    </header>
  );
};

export default Header;
