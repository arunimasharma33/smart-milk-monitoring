import { SensorData, SimulationPhase } from '@/lib/types';

interface DatasetTabProps {
  data: SensorData[];
  phase: SimulationPhase;
}

const DatasetTab = ({ data, phase }: DatasetTabProps) => {
  return (
    <div className="glass-panel animate-fade-up">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Sensor Data Log</h2>
          <p className="text-sm text-muted-foreground">
            {phase === 'idle' && 'Start simulation to begin collecting data.'}
            {phase === 'collecting' && '🔴 Live — new readings arriving...'}
            {phase === 'processing' && '⏳ Processing collected data...'}
            {phase === 'completed' && `✅ Collection complete — ${data.length} samples captured.`}
          </p>
        </div>
        {phase === 'collecting' && (
          <span className="flex items-center gap-2 text-sm text-destructive font-medium">
            <span className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
            LIVE
          </span>
        )}
      </div>

      {data.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">
          <p className="text-4xl mb-4">📡</p>
          <p className="text-lg">No data yet</p>
          <p className="text-sm">Go to Simulation tab and click Start to begin collecting sensor readings.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/30">
                <th className="px-4 py-3 text-left text-xs uppercase tracking-wider text-muted-foreground font-medium">#</th>
                <th className="px-4 py-3 text-left text-xs uppercase tracking-wider text-muted-foreground font-medium">Time</th>
                <th className="px-4 py-3 text-left text-xs uppercase tracking-wider text-muted-foreground font-medium">pH</th>
                <th className="px-4 py-3 text-left text-xs uppercase tracking-wider text-muted-foreground font-medium">Temp °C</th>
                <th className="px-4 py-3 text-left text-xs uppercase tracking-wider text-muted-foreground font-medium">Odor</th>
                <th className="px-4 py-3 text-left text-xs uppercase tracking-wider text-muted-foreground font-medium">Turbidity</th>
                <th className="px-4 py-3 text-left text-xs uppercase tracking-wider text-muted-foreground font-medium">Colour</th>
                <th className="px-4 py-3 text-left text-xs uppercase tracking-wider text-muted-foreground font-medium">Cond.</th>
                <th className="px-4 py-3 text-left text-xs uppercase tracking-wider text-muted-foreground font-medium">Weight</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => (
                <tr
                  key={`${row.timestamp}-${i}`}
                  className={`border-t border-border transition-colors ${
                    i === 0 && phase === 'collecting' ? 'bg-primary/10 animate-fade-up' : 'hover:bg-muted/10'
                  }`}
                >
                  <td className="px-4 py-2.5 text-muted-foreground">{data.length - i}</td>
                  <td className="px-4 py-2.5 font-mono text-xs">{row.timestamp}</td>
                  <td className={`px-4 py-2.5 ${row.pH > 7.0 ? 'text-destructive font-semibold' : ''}`}>{row.pH}</td>
                  <td className={`px-4 py-2.5 ${row.Temperature > 55 ? 'text-destructive font-semibold' : ''}`}>{row.Temperature}</td>
                  <td className={`px-4 py-2.5 ${row.Odor === 1 ? 'text-destructive' : 'text-success'}`}>{row.Odor ? '⚠️' : '✅'}</td>
                  <td className={`px-4 py-2.5 ${row.Turbidity === 1 ? 'text-destructive' : 'text-success'}`}>{row.Turbidity ? '⚠️' : '✅'}</td>
                  <td className="px-4 py-2.5">{row.Colour}</td>
                  <td className="px-4 py-2.5">{row.conductivity}</td>
                  <td className="px-4 py-2.5">{row.weight}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default DatasetTab;
