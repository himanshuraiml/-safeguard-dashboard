import { DashboardMetrics, TrafficDataPoint, IncidentData, Alert, ApiResponse } from '../types';

// Mock data generators
const generateTrafficData = (): TrafficDataPoint[] => {
  const data: TrafficDataPoint[] = [];
  const now = new Date();
  
  for (let i = 23; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
    data.push({
      timestamp: timestamp.toISOString(),
      users: Math.floor(Math.random() * 2000) + 8000,
      threats: Math.floor(Math.random() * 25) + 5,
    });
  }
  
  return data;
};

const generateIncidentsData = (): IncidentData[] => [
  { category: 'Cyberbullying', count: 28, color: '#ef4444' },
  { category: 'Predatory Contact', count: 15, color: '#dc2626' },
  { category: 'Inappropriate Content', count: 32, color: '#f97316' },
  { category: 'Privacy Violations', count: 12, color: '#8b5cf6' },
  { category: 'Other Threats', count: 8, color: '#6b7280' },
];

const generateAlerts = (): Alert[] => {
  const severities: Alert['severity'][] = ['LOW', 'MEDIUM', 'HIGH'];
  const titles = [
    'Suspicious contact request blocked',
    'Cyberbullying incident detected',
    'Inappropriate content filtered',
    'Predatory behavior pattern identified',
    'Privacy settings vulnerability found',
    'Harmful link blocked',
    'Age-inappropriate interaction detected',
    'Family safety rule triggered',
  ];
  
  const platforms = ['Instagram', 'TikTok', 'Discord', 'WhatsApp', 'Snapchat', 'Facebook', 'YouTube'];
  const locations = ['Social Media', 'Messaging App', 'Gaming Platform', 'Educational Site', 'Video Platform'];
  const users = ['Emma K.', 'Sarah M.', 'Jessica L.', 'Maya P.', 'Alex T.', 'Jordan S.'];
  
  const detailTemplates = {
    'Suspicious contact request blocked': {
      description: 'An unknown user attempted to initiate contact with a family member using suspicious behavior patterns typical of online predators.',
      actionTaken: 'Contact request automatically blocked and user reported to platform authorities',
      riskLevel: 'High - Potential predatory contact attempt',
      recommendations: [
        'Review privacy settings with family member',
        'Discuss safe online communication practices',
        'Consider limiting direct messaging from unknown users'
      ]
    },
    'Cyberbullying incident detected': {
      description: 'Harmful or threatening language was detected in communications directed at a family member.',
      actionTaken: 'Messages filtered and incident logged. Account blocked from further contact',
      riskLevel: 'Medium - Ongoing harassment risk',
      recommendations: [
        'Document the incident with screenshots',
        'Report to school counselors if applicable',
        'Consider temporary social media break',
        'Provide emotional support to affected family member'
      ]
    },
    'Inappropriate content filtered': {
      description: 'Content containing adult material, violence, or other age-inappropriate material was detected and filtered.',
      actionTaken: 'Content blocked from display and source added to restricted list',
      riskLevel: 'Low - Content exposure prevented',
      recommendations: [
        'Review content filtering settings',
        'Discuss age-appropriate online content',
        'Consider supervised browsing for younger users'
      ]
    }
  };
  
  return Array.from({ length: 25 }, (_, i) => {
    const title = titles[Math.floor(Math.random() * titles.length)];
    const platform = platforms[Math.floor(Math.random() * platforms.length)];
    const location = locations[Math.floor(Math.random() * locations.length)];
    const user = users[Math.floor(Math.random() * users.length)];
    
    // Get template or create generic details
    const template = detailTemplates[title as keyof typeof detailTemplates] || {
      description: 'A safety incident was detected and automatically handled by our protection systems.',
      actionTaken: 'Incident logged and appropriate protective measures applied',
      riskLevel: 'Medium - Monitoring continues',
      recommendations: ['Review family safety settings', 'Discuss online safety practices']
    };
    
    return {
      id: `alert-${Date.now()}-${i}`,
      title,
      timeISO: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toISOString(),
      severity: severities[Math.floor(Math.random() * severities.length)],
      details: {
        ...template,
        affectedUser: user,
        platform,
        location,
      }
    };
  });
};

// Report incident types
export interface IncidentReport {
  id: string;
  type: 'cyberbullying' | 'predator' | 'inappropriate_content' | 'privacy_violation' | 'sos' | 'other';
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'EMERGENCY';
  description: string;
  platform?: string;
  evidence?: {
    screenshots: File[];
    messages: string[];
    urls: string[];
  };
  location?: string;
  reporterAge?: number;
  isAnonymous: boolean;
  reportedAt: string;
  status: 'submitted' | 'reviewing' | 'action_taken' | 'resolved';
}

export interface ReportSubmission {
  type: IncidentReport['type'];
  severity: IncidentReport['severity'];
  description: string;
  platform?: string;
  evidence?: {
    screenshots?: string[]; // base64 for demo
    messages?: string[];
    urls?: string[];
  };
  location?: string;
  reporterAge?: number;
  isAnonymous: boolean;
}

// Simulated API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock API functions
export const apiService = {
  async getDashboardMetrics(): Promise<ApiResponse<DashboardMetrics>> {
    await delay(500); // Simulate network delay
    
    const metrics: DashboardMetrics = {
      safetyLevel: 'Safe',
      safetyProgress: 85,
      safeContacts: 1250,
      blockedThreats: 47,
      activeGuardians: 890,
    };
    
    return {
      data: metrics,
      status: 'success',
    };
  },

  async getTrafficData(range: string = '24h'): Promise<ApiResponse<TrafficDataPoint[]>> {
    await delay(300);
    
    return {
      data: generateTrafficData(),
      status: 'success',
    };
  },

  async getIncidentsData(): Promise<ApiResponse<IncidentData[]>> {
    await delay(200);
    
    return {
      data: generateIncidentsData(),
      status: 'success',
    };
  },

  async getAlerts(): Promise<ApiResponse<Alert[]>> {
    await delay(100);
    
    return {
      data: generateAlerts(),
      status: 'success',
    };
  },

  async submitReport(report: ReportSubmission): Promise<ApiResponse<{ reportId: string }>> {
    await delay(1000); // Simulate processing time
    
    const reportId = `report-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    // In a real app, this would save to database and trigger appropriate responses
    console.log('Report submitted:', { reportId, ...report });
    
    return {
      data: { reportId },
      status: 'success',
      message: 'Your report has been received and is being reviewed by our safety team.',
    };
  },

  async getMyReports(): Promise<ApiResponse<IncidentReport[]>> {
    await delay(300);
    
    // Mock user reports
    const reports: IncidentReport[] = [
      {
        id: 'report-1',
        type: 'cyberbullying',
        severity: 'MEDIUM',
        description: 'Someone is sending me mean messages on social media',
        platform: 'Instagram',
        isAnonymous: false,
        reportedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'action_taken',
      },
      {
        id: 'report-2',
        type: 'inappropriate_content',
        severity: 'HIGH',
        description: 'Received inappropriate images from unknown person',
        platform: 'WhatsApp',
        isAnonymous: true,
        reportedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'resolved',
      },
    ];
    
    return {
      data: reports,
      status: 'success',
    };
  },
};

// Real API integration points - Replace these with actual endpoints
export const realApiService = {
  async getDashboardMetrics(): Promise<ApiResponse<DashboardMetrics>> {
    const response = await fetch('/api/safety/metrics');
    return response.json();
  },

  async getTrafficData(range: string = '24h'): Promise<ApiResponse<TrafficDataPoint[]>> {
    const response = await fetch(`/api/safety/activity?range=${range}`);
    return response.json();
  },

  async getIncidentsData(): Promise<ApiResponse<IncidentData[]>> {
    const response = await fetch('/api/safety/incidents');
    return response.json();
  },

  async getAlerts(): Promise<ApiResponse<Alert[]>> {
    const response = await fetch('/api/safety/alerts');
    return response.json();
  },
};

// Toggle between mock and real API
export const USE_MOCK_API = true; // Set to false for production
export const api = USE_MOCK_API ? apiService : realApiService;