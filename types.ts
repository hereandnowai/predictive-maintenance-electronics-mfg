
export enum MachineStatus {
  Healthy = 'Healthy',
  Warning = 'Warning',
  Critical = 'Critical',
}

export interface SensorDataPoint {
  time: string;
  vibration: number;
  temperature: number;
  voltage: number;
  current: number;
}

export interface MaintenanceLog {
  date: string;
  technician: string;
  notes: string;
}

export interface Machine {
  id: string;
  name: string;
  type: string;
  status: MachineStatus;
  location: string;
  sensorData: SensorDataPoint[];
  maintenanceHistory: MaintenanceLog[];
}

export interface RootCauseAnalysis {
  likelyCause: string;
  recommendedActions: string[];
  confidenceScore: number;
}
