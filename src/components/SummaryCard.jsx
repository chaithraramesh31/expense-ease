const SummaryCard = ({ title, amount, icon: Icon, color, selectedMonth }) => {
  const month = new Date(`${selectedMonth}-01T00:00:00`).toLocaleDateString("en-US", {
    month: "long",
  })

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-6 min-w-0">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{title}</p>

        <div className={`p-3 rounded-lg ${color}`}>
          <Icon size={22} />
        </div>
      </div>

      <h3 className="text-xl sm:text-2xl font-bold text-slate-800 mt-4 [overflow-wrap:anywhere]">
        {amount}
      </h3>

      <p className="text-xs text-slate-400 mt-2">
        {month}
      </p>
    </div>
  );
};

export default SummaryCard;
