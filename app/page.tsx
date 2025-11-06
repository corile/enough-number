import ActionButtons from "@/components/ActionButtons";
import ExpenseCategory from "@/components/ExpenseCategory";
import Header from "@/components/Header";
import ProgressBar from "@/components/ProgressBar";
import SummaryCard from "@/components/SummaryCard";

export default function Home() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <Header />
        <main className="px-4 sm:px-6 lg:px-8 xl:px-20 2xl:px-40 flex flex-1 justify-center py-5 md:py-10">
          <div className="flex flex-col w-full max-w-7xl">
            <div className="flex flex-wrap justify-between items-start gap-6 p-4 mb-4">
              <div className="flex flex-col gap-3 min-w-72">
                <p className="text-4xl font-black leading-tight tracking-[-0.033em]">
                  Detail Your Lifetime Expenses
                </p>
                <p className="text-base font-normal leading-normal text-[#4c739a] dark:text-gray-400">
                  Provide your best estimates for each category you&apos;ve
                  selected. You can always come back and adjust these numbers
                  later.
                </p>
              </div>
            </div>
            <ProgressBar />
            <div className="flex flex-col lg:flex-row gap-8 mt-6">
              <div className="flex-grow">
                <div className="pb-3">
                  <div className="flex border-b border-[#cfdbe7] dark:border-gray-700 px-4 gap-8">
                    <a
                      className="flex flex-col items-center justify-center border-b-[3px] border-b-primary text-[#0d141b] dark:text-white pb-[13px] pt-4"
                      href="#"
                    >
                      <p className="text-sm font-bold leading-normal tracking-[0.015em]">
                        Housing
                      </p>
                    </a>
                    <a
                      className="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-[#4c739a] dark:text-gray-400 pb-[13px] pt-4 hover:border-b-primary/50"
                      href="#"
                    >
                      <p className="font-bold leading-normal tracking-[0.015em] text-sm">
                        Healthcare
                      </p>
                    </a>
                    <a
                      className="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-[#4c739a] dark:text-gray-400 pb-[13px] pt-4 hover:border-b-primary/50"
                      href="#"
                    >
                      <p className="font-bold leading-normal tracking-[0.015em] text-sm">
                        Education
                      </p>
                    </a>
                    <a
                      className="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-[#4c739a] dark:text-gray-400 pb-[13px] pt-4 hover:border-b-primary/50"
                      href="#"
                    >
                      <p className="font-bold leading-normal tracking-[0.015em] text-sm">
                        Transportation
                      </p>
                    </a>
                  </div>
                </div>
                <div className="flex flex-col p-4 gap-4">
                  <ExpenseCategory title="Mortgage/Rent" open>
                    <div className="pb-4 space-y-6">
                      <p className="text-[#4c739a] dark:text-gray-400 text-sm">
                        Fill in the details for your primary residence. Whether
                        you rent or own, this helps us project your long-term
                        housing costs.
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label
                            className="block text-sm font-medium mb-2"
                            htmlFor="mortgage-payment"
                          >
                            Monthly Payment
                          </label>
                          <div className="relative">
                            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                              $
                            </span>
                            <input
                              className="w-full rounded-lg border-[#cfdbe7] dark:border-gray-600 bg-background-light dark:bg-gray-700 pl-7 dark:text-white placeholder:text-gray-400 focus:ring-2 focus:ring-primary focus:border-primary"
                              id="mortgage-payment"
                              placeholder="e.g., 2,500"
                              type="text"
                            />
                          </div>
                        </div>
                        <div>
                          <label
                            className="block text-sm font-medium mb-2"
                            htmlFor="remaining-years"
                          >
                            Remaining Years on Mortgage
                          </label>
                          <input
                            className="w-full rounded-lg border-[#cfdbe7] dark:border-gray-600 bg-background-light dark:bg-gray-700 dark:text-white placeholder:text-gray-400 focus:ring-2 focus:ring-primary focus:border-primary"
                            id="remaining-years"
                            placeholder="e.g., 25"
                            type="text"
                          />
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">
                          Will this be paid off before retirement?
                        </span>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            className="sr-only peer"
                            type="checkbox"
                            value=""
                          />
                          <div className="w-11 h-6 bg-gray-200 dark:bg-gray-700 rounded-full peer peer-focus:ring-2 peer-focus:ring-primary/50 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                      </div>
                    </div>
                  </ExpenseCategory>
                  <ExpenseCategory title="Utilities">
                    <div className="pb-4 space-y-6">
                      <p className="text-[#4c739a] dark:text-gray-400 text-sm">
                        Estimate your average monthly utility costs. Include
                        electricity, water, gas, and internet.
                      </p>
                      <div>
                        <label
                          className="block text-sm font-medium mb-2"
                          htmlFor="utilities-payment"
                        >
                          Average Monthly Cost
                        </label>
                        <div className="relative">
                          <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                            $
                          </span>
                          <input
                            className="w-full rounded-lg border-[#cfdbe7] dark:border-gray-600 bg-background-light dark:bg-gray-700 pl-7 dark:text-white placeholder:text-gray-400 focus:ring-2 focus:ring-primary focus:border-primary"
                            id="utilities-payment"
                            placeholder="e.g., 300"
                            type="text"
                          />
                        </div>
                      </div>
                    </div>
                  </ExpenseCategory>
                  <ExpenseCategory title="Property Tax">
                    <div className="pb-4 space-y-6">
                      <p className="text-[#4c739a] dark:text-gray-400 text-sm">
                        Estimate your annual property tax. This is a recurring
                        expense for homeowners.
                      </p>
                      <div>
                        <label
                          className="block text-sm font-medium mb-2"
                          htmlFor="property-tax"
                        >
                          Annual Property Tax
                        </label>
                        <div className="relative">
                          <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                            $
                          </span>
                          <input
                            className="w-full rounded-lg border-[#cfdbe7] dark:border-gray-600 bg-background-light dark:bg-gray-700 pl-7 dark:text-white placeholder:text-gray-400 focus:ring-2 focus:ring-primary focus:border-primary"
                            id="property-tax"
                            placeholder="e.g., 4,000"
                            type="text"
                          />
                        </div>
                      </div>
                      <div>
                        <label
                          className="block text-sm font-medium mb-2"
                          htmlFor="inflation-rate"
                        >
                          Expected Annual Increase{" "}
                          <span className="text-gray-500">(2.0%)</span>
                        </label>
                        <input
                          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-primary"
                          id="inflation-rate"
                          max="10"
                          min="0"
                          step="0.1"
                          type="range"
                          defaultValue="2"
                        />
                      </div>
                    </div>
                  </ExpenseCategory>
                </div>
              </div>
              <SummaryCard />
            </div>
            <ActionButtons />
          </div>
        </main>
      </div>
    </div>
  );
}
