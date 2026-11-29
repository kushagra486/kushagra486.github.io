const GRAPHICS = [
  { file: 'sdk-matrix', alt: 'SDKs and services used by each flagship project', width: 760 },
  { file: 'chart-sdks', alt: 'SDKs and frameworks by number of projects', width: 520 },
  { file: 'chart-languages', alt: 'Public repositories by primary language', width: 520 },
  { file: 'flow-sudha', alt: 'Sudha Vatika business suite flowchart', width: 760 },
  { file: 'flow-inventory', alt: 'Bharat Inventory Manager architecture flowchart', width: 760 },
  { file: 'flow-office', alt: 'Bharat AI Office orchestration flowchart', width: 760 },
  { file: 'flow-nova', alt: 'NØVA routing pipeline flowchart', width: 560 },
  { file: 'flow-nexus', alt: 'Bharat AI Nexus architecture flowchart', width: 760 },
];

export function Insights() {
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="px-1">
        <h2 className="text-[26px] font-bold tracking-tight text-white">Graphs &amp; Flowcharts</h2>
        <p className="text-[13px] text-white/50">
          Built from repository code and dependency files, snapshot of 28 Nov 2026. Swipe sideways on small screens.
        </p>
      </div>
      {GRAPHICS.map((g) => (
        <div key={g.file} className="mac-scroll overflow-x-auto rounded-xl ring-[0.5px] ring-white/10">
          {/* eslint-disable-next-line @next/next/no-img-element -- static SVG in a static export */}
          <img src={`/graphics/${g.file}.svg`} alt={g.alt} width={g.width} className="mx-auto h-auto w-full min-w-[480px]" />
        </div>
      ))}
    </div>
  );
}
