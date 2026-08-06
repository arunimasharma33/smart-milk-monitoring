import { SensorData } from './types';

export const generateMockData = (): SensorData => {
  const makeSpoiled = Math.random() < 0.3;
  const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  let pH: number, temp: number, odor: number, turb: number, colour: number;

  if (makeSpoiled) {
    pH = parseFloat((Math.random() * (9.5 - 7.0) + 7.0).toFixed(1));
    temp = parseFloat((Math.random() * (90 - 55) + 55).toFixed(1));
    odor = Math.random() > 0.3 ? 1 : 0;
    turb = Math.random() > 0.3 ? 1 : 0;
    colour = Math.floor(Math.random() * (255 - 240) + 240);
  } else {
    pH = parseFloat((Math.random() * (6.8 - 6.5) + 6.5).toFixed(1));
    temp = parseFloat((Math.random() * (45 - 35) + 35).toFixed(1));
    odor = Math.random() > 0.8 ? 1 : 0;
    turb = Math.random() > 0.8 ? 1 : 0;
    colour = 255;
  }

  // Simple spoilage heuristic (no backend)
  const is_spoiled = (pH > 7.0 || temp > 55 || (odor === 1 && turb === 1)) ? 1 : 0;

  return {
    timestamp: now,
    pH,
    Temperature: temp,
    Odor: odor,
    Turbidity: turb,
    Colour: colour,
    conductivity: parseFloat((Math.random() * (6.5 - 3.5) + 3.5).toFixed(2)),
    weight: parseFloat((Math.random() * (1050.0 - 1000.0) + 1000.0).toFixed(1)),
    is_spoiled,
  };
};
