export interface PatientFeatures {
  age: number;
  sex: number; // 1 = male, 0 = female
  cp: number; // 0 = typical angina, 1 = atypical angina, 2 = non-anginal pain, 3 = asymptomatic
  trestbps: number; // resting blood pressure (in mm Hg)
  chol: number; // serum cholestoral in mg/dl
  fbs: number; // fasting blood sugar > 120 mg/dl (1 = true; 0 = false)
  restecg: number; // resting electrocardiographic results (0 = normal, 1 = ST-T wave abnormality, 2 = left ventricular hypertrophy)
  thalach: number; // maximum heart rate achieved
  exang: number; // exercise induced angina (1 = yes; 0 = no)
  oldpeak: number; // ST depression induced by exercise relative to rest
  slope: number; // the slope of the peak exercise ST segment (0 = upsloping, 1 = flat, 2 = downsloping)
  ca: number; // number of major vessels (0-3) colored by flourosopy
  thal: number; // 1 = normal; 2 = fixed defect; 3 = reversable defect
}

export interface PredictionResult {
  riskClass: 0 | 1; // 0 = Lower Risk / Absence, 1 = Higher Risk / Presence
  riskCategory: 'Lower Risk' | 'Higher Risk';
  probability: number; // 0.0 to 1.0
  confidenceScore: number;
  riskTier: 'Low' | 'Moderate' | 'High' | 'Critical';
}

export interface ShapValue {
  feature: string;
  featureKey: keyof PatientFeatures;
  value: number | string;
  impact: number; // Positive = pushes toward risk (red), Negative = pushes toward lower risk (blue)
  clinicalDescription: string;
}

export interface ModelMetrics {
  name: string;
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  rocAuc: number;
  confusionMatrix: {
    tp: number;
    fp: number;
    tn: number;
    fn: number;
  };
  rocCurve: { fpr: number; tpr: number }[];
  trainingTimeMs: number;
  description: string;
  bestParams: Record<string, string | number>;
}

export interface HeartDataRow extends PatientFeatures {
  id: number;
  target: number; // 0 = no disease / lower risk, 1 = disease / higher risk
}

