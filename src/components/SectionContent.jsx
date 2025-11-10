import SectionHeader from './SectionHeader';
import DataTable from './DataTable';
import { Home, Map, Layers, Landmark, Wrench, List, Database, Settings } from 'lucide-react';

const sample = {
  'Road Section': {
    icon: Map,
    subtitle: 'Manage high-level road sections and their attributes',
    columns: [
      { header: 'Code', accessor: 'code' },
      { header: 'Name', accessor: 'name' },
      { header: 'Length (km)', accessor: 'length' },
    ],
    data: [
      { code: 'RS-01', name: 'North Corridor', length: 12.4 },
      { code: 'RS-02', name: 'Coastal Ring', length: 34.1 },
    ],
  },
  'Road Segment': {
    icon: Layers,
    subtitle: 'Detailed segments within a road section',
    columns: [
      { header: 'Section', accessor: 'section' },
      { header: 'Segment ID', accessor: 'segment' },
      { header: 'Start (km)', accessor: 'start' },
      { header: 'End (km)', accessor: 'end' },
    ],
    data: [
      { section: 'North Corridor', segment: 'NC-001', start: 0, end: 3.2 },
      { section: 'North Corridor', segment: 'NC-002', start: 3.2, end: 6.1 },
    ],
  },
  Bridge: {
    icon: Landmark,
    subtitle: 'List of bridges and structural info',
    columns: [
      { header: 'Bridge ID', accessor: 'id' },
      { header: 'Name', accessor: 'name' },
      { header: 'Span (m)', accessor: 'span' },
    ],
    data: [
      { id: 'BR-01', name: 'Sunrise Bridge', span: 125 },
      { id: 'BR-02', name: 'Riverbend Bridge', span: 80 },
    ],
  },
  'Maintenance History (Segment Details)': {
    icon: Wrench,
    subtitle: 'Maintenance records for specific segments',
    columns: [
      { header: 'Segment', accessor: 'segment' },
      { header: 'Date', accessor: 'date' },
      { header: 'Work', accessor: 'work' },
    ],
    data: [
      { segment: 'NC-001', date: '2023-04-10', work: 'Pothole patching' },
      { segment: 'NC-001', date: '2024-01-22', work: 'Resurfacing' },
    ],
  },
  'Master > Condition': {
    icon: List,
    subtitle: 'Reference list of condition classes',
    columns: [
      { header: 'Code', accessor: 'code' },
      { header: 'Description', accessor: 'desc' },
    ],
    data: [
      { code: 'A', desc: 'Excellent' },
      { code: 'B', desc: 'Good' },
      { code: 'C', desc: 'Fair' },
      { code: 'D', desc: 'Poor' },
    ],
  },
  'Master > Pavement Material': {
    icon: Layers,
    subtitle: 'Reference list of pavement materials',
    columns: [
      { header: 'Code', accessor: 'code' },
      { header: 'Material', accessor: 'name' },
    ],
    data: [
      { code: 'AC', name: 'Asphalt Concrete' },
      { code: 'PC', name: 'Portland Cement Concrete' },
    ],
  },
  'Master > Subdistrict': {
    icon: Database,
    subtitle: 'Administrative subdistricts',
    columns: [
      { header: 'Code', accessor: 'code' },
      { header: 'Name', accessor: 'name' },
      { header: 'District', accessor: 'district' },
    ],
    data: [
      { code: 'SD-01', name: 'Lakeside', district: 'North' },
      { code: 'SD-02', name: 'Greenfield', district: 'East' },
    ],
  },
  Dashboard: {
    icon: Home,
    subtitle: 'Quick overview of assets and references',
    columns: [
      { header: 'Metric', accessor: 'metric' },
      { header: 'Value', accessor: 'value' },
    ],
    data: [
      { metric: 'Road Sections', value: 12 },
      { metric: 'Segments', value: 184 },
      { metric: 'Bridges', value: 23 },
    ],
  },
};

export default function SectionContent({ current }) {
  const cfg = sample[current] ?? sample.Dashboard;
  const Icon = cfg.icon;

  return (
    <section className="max-w-6xl mx-auto px-4 py-8">
      <SectionHeader title={current} subtitle={cfg.subtitle} icon={Icon} />
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
        <DataTable columns={cfg.columns} data={cfg.data} />
      </div>
    </section>
  );
}
