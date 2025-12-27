export interface WeatherData {
  temp: number;
  condition: string;
}

export interface QuoteData {
  text: string;
  author?: string;
}

export enum LocationState {
    Idle,
    Loading,
    Success,
    Error
}
