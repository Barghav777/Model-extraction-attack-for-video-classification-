
export interface Prediction {
  label: string;
  confidence: number; // A value between 0 and 1
}

export type ModelType = 'Original' | 'Blackbox' | 'Greybox';

export interface ModelResult {
  modelName: string;
  type: ModelType;
  predictions: Prediction[];
}

export interface AnalysisResult {
  actionClassification: {
    original: ModelResult;
    blackbox: ModelResult[];
    greybox: ModelResult;
  };
  videoClassification: {
    original: ModelResult;
    blackbox: ModelResult[];
    greybox: ModelResult;
  };
}
