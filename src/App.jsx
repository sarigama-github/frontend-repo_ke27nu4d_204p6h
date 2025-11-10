import { useState } from 'react';
import TopNav from './components/TopNav';
import HeroBanner from './components/HeroBanner';
import SectionContent from './components/SectionContent';

export default function App() {
  const [current, setCurrent] = useState('Dashboard');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <TopNav current={current} onSelect={setCurrent} />
      <div className="mt-4">
        <HeroBanner />
      </div>
      <SectionContent current={current} />
      <footer className="mt-8 py-8 text-center text-xs text-slate-500">
        Built with ❤️ for streamlined asset management.
      </footer>
    </div>
  );
}
