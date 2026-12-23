import { predictionSamples } from "./data.js";
import { crowdLevel } from "./crowd.js";

export function getPredictions() {
  return predictionSamples.map(sample => ({
    ...sample,
    level: crowdLevel(sample.estimate, 100)
  }));
}
