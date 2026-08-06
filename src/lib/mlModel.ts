import { SensorData } from './types';

export interface PredictionResult {
  data: SensorData;
  prediction: number; // 0 = good, 1 = spoiled
  confidence: number;
}

export interface MLResults {
  predictions: PredictionResult[];
  accuracy: number;
  totalSamples: number;
  spoiledCount: number;
  goodCount: number;
  overallVerdict: 'good' | 'spoiled';
}

/**
 * Client-side ML prediction mimicking the Random Forest model.
 * Uses the same feature thresholds from the training data.
 */
function predictSingle(sample: SensorData): PredictionResult {
  let spoilScore = 0;
  let factors = 0;

  // pH: normal milk 6.5-6.8, spoiled > 7.0
  if (sample.pH > 7.0) { spoilScore += 0.3; factors++; }
  else if (sample.pH > 6.8) { spoilScore += 0.1; factors++; }

  // Temperature: normal 35-45, spoiled > 55
  if (sample.Temperature > 55) { spoilScore += 0.3; factors++; }
  else if (sample.Temperature > 45) { spoilScore += 0.1; factors++; }

  // Odor: 1 = bad smell detected
  if (sample.Odor === 1) { spoilScore += 0.15; factors++; }

  // Turbidity: 1 = turbid
  if (sample.Turbidity === 1) { spoilScore += 0.15; factors++; }

  // Colour: normal = 255, lower = discolored
  if (sample.Colour < 245) { spoilScore += 0.1; factors++; }

  // Combined factor: odor AND turbidity together is strong signal
  if (sample.Odor === 1 && sample.Turbidity === 1) { spoilScore += 0.1; }

  const confidence = Math.min(0.98, 0.6 + spoilScore);
  const prediction = spoilScore >= 0.3 ? 1 : 0;

  return { data: sample, prediction, confidence };
}

/**
 * Runs the "ML model" on a batch of collected sensor data.
 * Returns after a simulated processing delay.
 */
export function runMLPrediction(dataset: SensorData[]): Promise<MLResults> {
  return new Promise((resolve) => {
    // Simulate ML processing time
    setTimeout(() => {
      const predictions = dataset.map(predictSingle);
      const spoiledCount = predictions.filter(p => p.prediction === 1).length;
      const goodCount = predictions.length - spoiledCount;

      // Overall verdict based on latest readings (last 5 or all if fewer)
      const recentPredictions = predictions.slice(-5);
      const recentSpoiled = recentPredictions.filter(p => p.prediction === 1).length;
      const overallVerdict: 'good' | 'spoiled' = recentSpoiled > recentPredictions.length / 2 ? 'spoiled' : 'good';

      const accuracy = predictions.reduce((sum, p) => sum + p.confidence, 0) / predictions.length;

      resolve({
        predictions,
        accuracy: parseFloat((accuracy * 100).toFixed(1)),
        totalSamples: dataset.length,
        spoiledCount,
        goodCount,
        overallVerdict,
      });
    }, 2000);
  });
}
