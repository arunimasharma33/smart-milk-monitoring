import { useState, useEffect, useCallback, useRef } from 'react';
import DashboardHeader from '@/components/DashboardHeader';
import TabNav from '@/components/TabNav';
import SimulationTab from '@/components/SimulationTab';
import DatasetTab from '@/components/DatasetTab';
import ResultsTab from '@/components/ResultsTab';
import SystemModelTab from '@/components/SystemModelTab';
import { SensorData, SimulationPhase } from '@/lib/types';
import { generateMockData } from '@/lib/mockData';
import { runMLPrediction, MLResults } from '@/lib/mlModel';

const TABS = [
  { id: 'simulation', label: 'Simulation' },
  { id: 'dataset', label: 'Dataset Achieved' },
  { id: 'results', label: 'Results' },
  { id: 'model', label: 'System Model' },
];

const Index = () => {
  const [activeTab, setActiveTab] = useState('simulation');
  const [data, setData] = useState<SensorData[]>([]);
  const [phase, setPhase] = useState<SimulationPhase>('idle');
  const [mlResults, setMlResults] = useState<MLResults | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const totalScans = data.length;
  const spoiledCount = mlResults?.spoiledCount ?? 0;
  const latestStatus = mlResults ? mlResults.overallVerdict === 'spoiled' : null;

  const addDataPoint = useCallback(() => {
    const point = generateMockData();
    setData(prev => {
      const updated = [point, ...prev];
      return updated.slice(0, 100);
    });
  }, []);

  const startSimulation = useCallback(() => {
    setData([]);
    setMlResults(null);
    setPhase('collecting');
    addDataPoint();
    intervalRef.current = setInterval(addDataPoint, 2000);
  }, [addDataPoint]);

  const stopSimulation = useCallback(async () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = null;
    setPhase('processing');

    // Run ML model on collected data
    const collectedData = [...data].reverse(); // chronological order
    const results = await runMLPrediction(collectedData);
    setMlResults(results);
    setPhase('completed');
    setActiveTab('results'); // Auto-switch to results
  }, [data]);

  const resetSimulation = useCallback(() => {
    setData([]);
    setMlResults(null);
    setPhase('idle');
  }, []);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <div className="bg-anim relative min-h-screen">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <DashboardHeader isSpoiled={latestStatus} />
        <TabNav tabs={TABS} activeTab={activeTab} onTabChange={setActiveTab} />

        <main>
          {activeTab === 'simulation' && (
            <SimulationTab
              phase={phase}
              dataCount={data.length}
              onStart={startSimulation}
              onStop={stopSimulation}
              onReset={resetSimulation}
            />
          )}
          {activeTab === 'dataset' && <DatasetTab data={data} phase={phase} />}
          {activeTab === 'results' && (
            <ResultsTab
              data={[...data].reverse()}
              mlResults={mlResults}
              phase={phase}
            />
          )}
          {activeTab === 'model' && (
            <SystemModelTab mlVerdict={mlResults?.overallVerdict ?? null} />
          )}
        </main>
      </div>
    </div>
  );
};

export default Index;
