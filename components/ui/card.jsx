export const StatCard = ({ type, count, label, icon }) => {
  return (
    <div className="flex flex-1 p-5 flex-col gap-4 rounded-sm border border-white/10 bg-white/5 backdrop-blur-lg transition-all hover:bg-white/10">
      <div className="flex items-center gap-4">
        <div
          className={`rounded-full p-3`}
        >
          {icon}
        </div>
        <h2 className="text-3xl font-medium text-white">{count}</h2>
      </div>

      <p className="text-14-regular text-gray-400 font-medium">{label}</p>
    </div>
  );
};
