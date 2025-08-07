import { MoreHorizontal } from "lucide-react";
import { formatChangeValue } from "../helpers/utils.ts";

interface SummaryCardProps {
  title: string;
  amount: string | number;
  change: number;
}

const SummaryCard = ({ title, amount, change }: SummaryCardProps) => {
  return (
    <div className="bg-gray-100 p-6 rounded-xl">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold">{title}</p>

        <button className="p-2 hover:bg-gray-100 flex items-center">
          <MoreHorizontal className="w-6 h-6 text-black" />
        </button>
      </div>
      <div className="mt-2 flex flex-col items-baseline space-x-2">
        <span className="text-2xl font-semibold">{amount}</span>
        <span className={`text-sm font-medium text-gray-500`}>
          {formatChangeValue(change)}
        </span>
      </div>
    </div>
  );
};

export default SummaryCard;
