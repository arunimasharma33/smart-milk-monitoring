import { SimulationPhase } from '@/lib/types';

interface SimulationTabProps {
  phase: SimulationPhase;
  dataCount: number;
  onStart: () => void;
  onStop: () => void;
  onReset: () => void;
}

const nodes = [
  { icon: '📡', label: 'Sensors', desc: 'pH, Temp, Turbidity...', phase: 'collecting' as const },
  { icon: '⚙️', label: 'Processor', desc: 'Data Aggregation', phase: 'collecting' as const },
  { icon: '🧠', label: 'ML Model', desc: 'Random Forest', phase: 'processing' as const },
  { icon: '📊', label: 'Output', desc: 'Status: Good/Spoiled', phase: 'completed' as const },
];

const phaseOrder: SimulationPhase[] = ['idle', 'collecting', 'processing', 'completed'];

const SimulationTab = ({ phase, dataCount, onStart, onStop, onReset }: SimulationTabProps) => {
  const currentPhaseIdx = phaseOrder.indexOf(phase);

  return (
    <div className="glass-panel animate-fade-up">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-foreground mb-1">System Simulation</h2>
        <p className="text-muted-foreground text-sm">
          {phase === 'idle' && 'Click Start to begin generating sensor data.'}
          {phase === 'collecting' && `Collecting sensor data... (${dataCount} readings captured)`}
          {phase === 'processing' && '🧠 Running ML model on collected data...'}
          {phase === 'completed' && '✅ Analysis complete! View results in the Results tab.'}
        </p>
      </div>

      {/* Pipeline visualization */}
      <div className="flex flex-col sm:flex-row items-center justify-around py-8 gap-4">
        {nodes.map((node, i) => {
          const nodePhaseIdx = phaseOrder.indexOf(node.phase);
          const isActive = phase !== 'idle' && nodePhaseIdx <= currentPhaseIdx;
          const isPulsing = node.phase === phase;

          return (
            <div key={node.label} className="contents">
              <div className={`flex-1 max-w-[200px] w-full glass-panel !p-6 text-center transition-all duration-500 ${
                isActive ? 'border-primary/60 scale-105' : 'opacity-40'
              } ${isPulsing ? 'animate-pulse' : ''}`}>
                <div className="text-4xl mb-3">{node.icon}</div>
                <div className={`font-semibold mb-1 ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>{node.label}</div>
                <div className="text-xs text-muted-foreground">{node.desc}</div>
              </div>
              {i < nodes.length - 1 && (
                <span className={`text-2xl rotate-90 sm:rotate-0 transition-colors ${
                  isActive && nodePhaseIdx < currentPhaseIdx ? 'text-primary' : 'text-muted-foreground/30'
                }`}>➔</span>
              )}
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="flex justify-center gap-4 mt-4">
        {phase === 'idle' && (
          <button
            onClick={onStart}
            className="px-8 py-3 rounded-2xl font-semibold text-lg transition-all duration-300 max-w-xs w-full text-primary-foreground"
            style={{ background: 'var(--gradient-primary)', boxShadow: 'var(--shadow-glow-blue)' }}
          >
            ▶ Start Sensor Simulation
          </button>
        )}
        {phase === 'collecting' && (
          <button
            onClick={onStop}
            className="px-8 py-3 rounded-2xl font-semibold text-lg transition-all duration-300 max-w-xs w-full"
            style={{ background: 'var(--gradient-danger)', boxShadow: '0 4px 15px hsla(0,72%,65%,0.4)', color: 'white' }}
          >
            ⏹ Stop & Analyze ({dataCount} samples)
          </button>
        )}
        {phase === 'processing' && (
          <div className="px-8 py-3 rounded-2xl font-semibold text-lg text-center text-muted-foreground animate-pulse">
            ⏳ Processing data through ML model...
          </div>
        )}
        {phase === 'completed' && (
          <button
            onClick={onReset}
            className="px-8 py-3 rounded-2xl font-semibold text-lg transition-all duration-300 max-w-xs w-full bg-muted/30 text-foreground border border-border hover:bg-muted/50"
          >
            🔄 New Simulation
          </button>
        )}
      </div>
    </div>
  );
};

export default SimulationTab;
