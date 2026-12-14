type Props = {
  value: number;
  isPercentage: boolean;
  title: string;
  Icon: React.ReactNode;
};

export const AnalyticsCard = ({ value, isPercentage, title, Icon }: Props) => {
  const valueDisplay = isPercentage ? `${value}%` : value;
  return (
    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="p-3 bg-red-500 rounded-lg w-fit shrink-0">{Icon}</div>
        <div className="min-w-0 break-words">
          <p className="text-lg font-bold text-gray-900">{valueDisplay}</p>
          <p className="text-gray-600">{title}</p>
        </div>
      </div>
    </div>
  );
};
