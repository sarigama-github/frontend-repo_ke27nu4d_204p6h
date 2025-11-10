import { useState } from 'react';
import { Home, Map, Layers, Landmark, Wrench, List, Settings, Database, ChevronDown } from 'lucide-react';

const MenuButton = ({ label, icon: Icon, onClick, active }) => (
  <button
    onClick={onClick}
    className={`inline-flex items-center gap-2 px-4 py-2 rounded-md transition-colors duration-150 ${
      active ? 'bg-blue-600 text-white' : 'text-slate-700 hover:bg-slate-100'
    }`}
  >
    {Icon && <Icon size={18} />}
    <span className="font-medium">{label}</span>
  </button>
);

const Dropdown = ({ label, icon: Icon, children }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-slate-700 hover:bg-slate-100 transition-colors"
      >
        {Icon && <Icon size={18} />}
        <span className="font-medium">{label}</span>
        <ChevronDown size={16} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="absolute top-full left-0 mt-2 w-56 rounded-lg border border-slate-200 bg-white shadow-xl p-2 z-20">
          {children}
        </div>
      )}
    </div>
  );
};

const DropdownItem = ({ label, icon: Icon, onClick }) => (
  <button
    onClick={onClick}
    className="w-full text-left flex items-center gap-3 px-3 py-2 rounded-md text-slate-700 hover:bg-slate-100"
  >
    {Icon && <Icon size={18} className="text-slate-500" />}
    <span>{label}</span>
  </button>
);

export default function TopNav({ current, onSelect }) {
  return (
    <header className="sticky top-0 z-10 w-full border-b border-slate-200 backdrop-blur bg-white/80">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-500 flex items-center justify-center text-white font-bold">A</div>
            <div className="leading-tight">
              <div className="font-semibold text-slate-800">Admin Console</div>
              <div className="text-xs text-slate-500">Road & Bridge Management</div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-2">
            <MenuButton
              label="Dashboard"
              icon={Home}
              active={current === 'Dashboard'}
              onClick={() => onSelect('Dashboard')}
            />

            <Dropdown label="Road" icon={Map}>
              <DropdownItem label="Road Section" icon={Map} onClick={() => onSelect('Road Section')} />
              <DropdownItem label="Road Segment" icon={Layers} onClick={() => onSelect('Road Segment')} />
              <DropdownItem label="Maintenance History (Segment Details)" icon={Wrench} onClick={() => onSelect('Maintenance History (Segment Details)')} />
            </Dropdown>

            <MenuButton
              label="Bridge"
              icon={Landmark}
              active={current === 'Bridge'}
              onClick={() => onSelect('Bridge')}
            />

            <Dropdown label="Master" icon={Settings}>
              <DropdownItem label="Condition" icon={List} onClick={() => onSelect('Master > Condition')} />
              <DropdownItem label="Pavement Material" icon={Layers} onClick={() => onSelect('Master > Pavement Material')} />
              <DropdownItem label="Subdistrict" icon={Database} onClick={() => onSelect('Master > Subdistrict')} />
            </Dropdown>
          </nav>

          <div className="md:hidden">
            {/* Simple compact current section indicator on mobile */}
            <span className="text-sm px-2 py-1 rounded-md bg-blue-50 text-blue-700">{current}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
