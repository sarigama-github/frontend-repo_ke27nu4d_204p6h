export default function SectionHeader({ title, subtitle, icon: Icon }) {
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-start gap-3">
        {Icon && (
          <div className="h-10 w-10 rounded-lg bg-blue-600/10 text-blue-700 flex items-center justify-center">
            <Icon size={20} />
          </div>
        )}
        <div>
          <h2 className="text-xl font-semibold text-slate-800">{title}</h2>
          {subtitle && <p className="text-sm text-slate-500 mt-1">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
}
