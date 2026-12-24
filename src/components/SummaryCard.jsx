const SummaryCard = ({ title, amount, icon: Icon, color }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{title}</p>

        <div className={`p-3 rounded-lg ${color}`}>
          <Icon size={22} />
        </div>
      </div>

      <h3 className="text-2xl font-bold text-slate-800 mt-4">
        {amount}
      </h3>

      <p className="text-xs text-slate-400 mt-2">
        Selected month
      </p>
    </div>
  );
};

export default SummaryCard;
