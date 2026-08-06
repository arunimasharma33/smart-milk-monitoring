import { SensorData, SimulationPhase } from '@/lib/types';
import { MLResults } from '@/lib/mlModel';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface ResultsTabProps {
  data: SensorData[];
  mlResults: MLResults | null;
  phase: SimulationPhase;
}

const COLORS = ['hsl(142 71% 45%)', 'hsl(0 72% 65%)'];

const ResultsTab = ({ data, mlResults, phase }: ResultsTabProps) => {
  if (phase === 'idle' || phase === 'collecting') {
    return (
      <div className="glass-panel animate-fade-up text-center py-16">
        <p className="text-4xl mb-4">🧠</p>
        <p className="text-lg text-foreground font-semibold">Waiting for data</p>
        <p className="text-sm text-muted-foreground mt-2">
          {phase === 'idle'
            ? 'Start the simulation, collect sensor data, then stop to run the ML model.'
            : 'Data is being collected... Stop the simulation to analyze.'}
        </p>
      </div>
    );
  }

  if (phase === 'processing') {
    return (
      <div className="glass-panel animate-fade-up text-center py-16">
        <p className="text-4xl mb-4 animate-pulse">🧠</p>
        <p className="text-lg text-foreground font-semibold animate-pulse">Running Random Forest Model...</p>
        <p className="text-sm text-muted-foreground mt-2">Analyzing {data.length} sensor readings</p>
      </div>
    );
  }

  if (!mlResults) return null;

  const last20 = data.slice(-20);
  const pieData = [
    { name: 'Good', value: mlResults.goodCount },
    { name: 'Spoiled', value: mlResults.spoiledCount },
  ];

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Verdict banner */}
      <div className={`glass-panel text-center py-6 border-2 ${
        mlResults.overallVerdict === 'spoiled' ? 'border-destructive/50 bg-destructive/5' : 'border-success/50 bg-success/5'
      }`}>
        <div className="text-4xl mb-2">{mlResults.overallVerdict === 'spoiled' ? '🚨' : '✅'}</div>
        <h2 className={`text-2xl font-extrabold ${
          mlResults.overallVerdict === 'spoiled' ? 'text-destructive' : 'text-success'
        }`}>
          {mlResults.overallVerdict === 'spoiled' ? 'MILK IS SPOILED' : 'MILK IS FRESH'}
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          ML Model Confidence: {mlResults.accuracy}% • {mlResults.totalSamples} samples analyzed
        </p>
        {mlResults.overallVerdict === 'spoiled' && (
          <p className="text-sm text-destructive mt-2 font-medium">
            ⚠️ Actuators activated: LED RED • Buzzer ON • Voice Warning Playing
          </p>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="glass-panel text-center">
          <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Verdict</h3>
          <div className={`text-2xl font-extrabold ${mlResults.overallVerdict === 'spoiled' ? 'text-destructive' : 'text-success'}`}>
            {mlResults.overallVerdict === 'spoiled' ? 'Spoiled' : 'Good'}
          </div>
        </div>
        <div className="glass-panel text-center">
          <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Samples</h3>
          <div className="text-2xl font-extrabold text-foreground">{mlResults.totalSamples}</div>
        </div>
        <div className="glass-panel text-center">
          <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Good</h3>
          <div className="text-2xl font-extrabold text-success">{mlResults.goodCount}</div>
        </div>
        <div className="glass-panel text-center">
          <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Spoiled</h3>
          <div className="text-2xl font-extrabold text-destructive">{mlResults.spoiledCount}</div>
        </div>
      </div>

      {/* Pie + Prediction log */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel">
          <h2 className="text-lg font-semibold mb-4">Classification Distribution</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-panel">
          <h2 className="text-lg font-semibold mb-4">Per-Sample Predictions</h2>
          <div className="max-h-[250px] overflow-y-auto space-y-1">
            {mlResults.predictions.map((p, i) => (
              <div key={i} className="flex items-center justify-between text-sm py-1.5 px-2 rounded-lg hover:bg-muted/10">
                <span className="font-mono text-xs text-muted-foreground">{p.data.timestamp}</span>
                <span className={`font-semibold ${p.prediction === 1 ? 'text-destructive' : 'text-success'}`}>
                  {p.prediction === 1 ? '⚠️ Spoiled' : '✅ Good'}
                </span>
                <span className="text-xs text-muted-foreground">{(p.confidence * 100).toFixed(0)}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel">
          <h2 className="text-lg font-semibold mb-4">pH & Turbidity Trends</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={last20}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="timestamp" tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <Tooltip contentStyle={{ background: 'hsl(222 47% 11%)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12 }} />
              <Legend />
              <Line type="monotone" dataKey="pH" stroke="#38bdf8" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="Turbidity" stroke="#c084fc" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="glass-panel">
          <h2 className="text-lg font-semibold mb-4">Temperature Sensor Data</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={last20}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="timestamp" tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <Tooltip contentStyle={{ background: 'hsl(222 47% 11%)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12 }} />
              <Legend />
              <Line type="monotone" dataKey="Temperature" stroke="#f43f5e" strokeWidth={3} dot={{ fill: '#f43f5e', r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default ResultsTab;
