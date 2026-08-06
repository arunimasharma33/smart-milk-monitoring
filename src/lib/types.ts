export interface SensorData {
  timestamp: string;
  pH: number;
  Temperature: number;
  Odor: number;
  Turbidity: number;
  Colour: number;
  conductivity: number;
  weight: number;
  is_spoiled: number;
}

export type SimulationPhase = 'idle' | 'collecting' | 'processing' | 'completed';
