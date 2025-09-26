export interface DashboardMetrics {
  safetyLevel: 'Safe' | 'Caution' | 'Alert';
  safetyProgress: number; // 0-100
  safeContacts: number;
  blockedThreats: number;
  activeGuardians: number;
}

export interface TrafficDataPoint {
  timestamp: string;
  users: number;
  threats: number;
}

export interface IncidentData {
  category: string;
  count: number;
  color: string;
}

export interface Alert {
  id: string;
  title: string;
  timeISO: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH';
  details: {
    description: string;
    affectedUser?: string;
    location?: string;
    platform?: string;
    actionTaken: string;
    riskLevel: string;
    recommendations?: string[];
  };
}

export interface ApiResponse<T> {
  data: T;
  status: 'success' | 'error';
  message?: string;
}