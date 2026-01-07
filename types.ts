
export enum AQICategory {
  GOOD = 'Good',
  MODERATE = 'Moderate',
  POOR = 'Poor',
  SEVERE = 'Severe',
  UNSPECIFIED = 'Unknown'
}

export interface AQIData {
  aqi: number;
  category: AQICategory;
  dominantPollutant: string;
  healthAdvisory: string;
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  city: string;
  locality?: string;
  timestamp: string;
  pollutants: {
    pm25: number;
    pm10: number;
    no2: number;
    o3: number;
  };
}

export interface HealthGuideline {
  category: AQICategory;
  general: string;
  children: string;
  elderly: string;
  asthma: string;
  color: string;
  bgColor: string;
}

export interface GroundingSource {
  title: string;
  uri: string;
  snippet?: string;
  lat?: number;
  lng?: number;
}

export interface NearbyStationResponse {
  text: string;
  sources: GroundingSource[];
}
