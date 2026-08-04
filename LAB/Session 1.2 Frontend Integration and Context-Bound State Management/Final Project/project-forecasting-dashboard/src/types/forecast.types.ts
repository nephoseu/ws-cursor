export interface Forecast {
    id: string;
    projectName: string;
    period: string;
    confidence: number;
    createdAt: string;
  }
  
  export interface ApiError {
    error: string;
  }