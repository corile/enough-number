"use client";
import React from "react";
import * as Collapsible from "@radix-ui/react-collapsible";

interface ExpenseCategoryProps {
  title: string;
  children: React.ReactNode;
  open?: boolean;
}

const ExpenseCategory = ({
  title,
  children,
  open,
}: ExpenseCategoryProps) => {
  return (
    <Collapsible.Root
      defaultOpen={open}
      className="flex flex-col rounded-xl border border-[#cfdbe7] dark:border-gray-700 bg-white dark:bg-background-dark px-4 group"
    >
      <Collapsible.Trigger asChild>
        <summary className="flex cursor-pointer items-center justify-between gap-6 py-4 list-none">
          <p className="text-base font-bold">{title}</p>
          <span className="material-symbols-outlined text-2xl group-open:rotate-180 transition-transform duration-300">
            expand_more
          </span>
        </summary>
      </Collapsible.Trigger>
      <Collapsible.Content>{children}</Collapsible.Content>
    </Collapsible.Root>
  );
};

export default ExpenseCategory;
