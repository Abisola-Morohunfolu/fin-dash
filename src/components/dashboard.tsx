import React from "react";
import CaretDown from "../assets/caret-down.svg?react";
import { MoreHorizontal } from "lucide-react";
import Navbar from "./navbar.tsx";
import { formatAmount } from "../helpers/utils.ts";
import SummaryCard from "./summary-card.tsx";
import {AVATARS, SUMMARY_DATA, TRANSACTIONS} from "../helpers/data.ts";

const WalletLedger: React.FC = () => {
  return (
    <div className="flex h-screen text-gray-700">
      <Navbar />

      <main className="flex-1 p-8 overflow-auto">
        <div className="flex justify-between  items-start mb-8">
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-3xl font-bold mr-2">
                <span className="flex items-center">
                  Wallet Ledger <CaretDown className="fill-black ml-1" />
                </span>
              </h1>
              <span className="px-2 py-0.5 text-sm bg-green-50 text-black rounded-full flex items-center">
                <span className="inline-block h-[5px] w-[5px] bg-green-700 rounded-[5px] mr-1"></span>
                <span>Active</span>
              </span>
            </div>
            <div className="flex item-center">
              <div className="flex items-center -space-x-2">
                {AVATARS.map((avatar) => (
                  <img
                    key={avatar.id}
                    className="w-8 h-8 rounded-full border-2 border-white"
                    src={avatar.src}
                    alt={avatar.alt}
                  />
                ))}
              </div>
              <span className="ml-2 text-sm text-gray-500 flex items-center">
                Ava, Liam, Noah +12 others
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button className="flex items-center px-4 py-1 bg-[#4B8B9F] h-[36px] text-black rounded-[16px] text-sm hover:bg-[#22505f]">
              Share
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-[36px] h-[36px] w-[36px] flex items-center border-1 border-gray-300">
              <MoreHorizontal className="w-6 h-6 text-gray-500" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b mb-6">
          <ul className="flex space-x-8">
            <li className="pb-2 border-b-2 border-blue-600 font-medium">
              Overview
            </li>
            <li className="pb-2 text-gray-500 hover:text-gray-700 cursor-pointer">
              Transactions
            </li>
          </ul>
        </div>

        {/* Summary Cards */}
        <h3 className="font-semibold text-[20px] mb-2">Summary</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <SummaryCard
            title="Total Balance"
            amount={formatAmount(SUMMARY_DATA.totalBalance, "USD")}
            change={SUMMARY_DATA.balanceChange}
          />
          <SummaryCard
            title="Total Credits"
            amount={formatAmount(SUMMARY_DATA.totalCredits, "USD")}
            change={SUMMARY_DATA.creditsChange}
          />
          <SummaryCard
            title="Total Balance"
            amount={formatAmount(SUMMARY_DATA.totalDebits, "USD")}
            change={SUMMARY_DATA.debitsChange}
          />
          <SummaryCard
            title="Total Transactions"
            amount={SUMMARY_DATA.transactionCount}
            change={SUMMARY_DATA.transactionChange}
          />
        </div>

        <div className="bg-white rounded-xl overflow-hidden">
          <table className="min-w-full">
            <thead>
              <tr>
                {["Date", "Remark", "Amount", "Currency", "Type"].map(
                  (heading, idx) => (
                    <th
                      key={idx}
                      className={`px-6 py-3 mx-1 text-left text-xs font-medium text-gray-500 tracking-wider border-b border-gray-200 ${
                        heading === "Date" ? "w-[60%]" : ""
                      }`}
                    >
                      <span className="flex items-center">
                        {heading} <CaretDown />
                      </span>
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {TRANSACTIONS.map((txn) => (
                <tr key={txn.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {txn.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {txn.remark}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {formatAmount(txn.amount, txn.currency)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {txn.currency}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm flex items-center">
                    <span className="bg-gray-200 rounded-[16px] px-4 py-1">
                      <span
                        className={`w-2 h-2 inline-block rounded-full mr-2 ${
                          txn.type === "Credit" ? "bg-green-500" : "bg-red-500"
                        }`}
                      />
                      {txn.type}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default WalletLedger;
