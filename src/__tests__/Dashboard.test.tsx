import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Dashboard } from '../components/Dashboard';
import { api } from '../services/api';

// Mock the API
jest.mock('../services/api', () => ({
  api: {
    getDashboardMetrics: jest.fn(),
    getTrafficData: jest.fn(),
    getIncidentsData: jest.fn(),
    getAlerts: jest.fn(),
  },
}));

const mockApi = api as jest.Mocked<typeof api>;

const mockResponses = {
  metrics: {
    data: {
      safetyLevel: 'Safe' as const,
      safetyProgress: 85,
      safeContacts: 1250,
      blockedThreats: 47,
      activeGuardians: 890,
    },
    status: 'success' as const,
  },
  traffic: {
    data: [
      { timestamp: new Date().toISOString(), users: 1000, threats: 5 },
    ],
    status: 'success' as const,
  },
  incidents: {
    data: [
      { category: 'Malware', count: 45, color: '#ef4444' },
    ],
    status: 'success' as const,
  },
  alerts: {
    data: [
      {
        id: '1',
        title: 'Test alert',
        timeISO: new Date().toISOString(),
        severity: 'HIGH' as const,
      },
    ],
    status: 'success' as const,
  },
};

describe('Dashboard', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockApi.getDashboardMetrics.mockResolvedValue(mockResponses.metrics);
    mockApi.getTrafficData.mockResolvedValue(mockResponses.traffic);
    mockApi.getIncidentsData.mockResolvedValue(mockResponses.incidents);
    mockApi.getAlerts.mockResolvedValue(mockResponses.alerts);
  });

  it('renders dashboard title and main components', async () => {
    render(<Dashboard />);
    
    expect(screen.getByText('Safeguard AI Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Protecting Women & Children Online')).toBeInTheDocument();
    
    await waitFor(() => {
      expect(screen.getByText('Safe')).toBeInTheDocument(); // Safety level
      expect(screen.getByText('1.3K')).toBeInTheDocument(); // Safe contacts formatted
      expect(screen.getByText('47')).toBeInTheDocument(); // Blocked threats
      expect(screen.getByText('890')).toBeInTheDocument(); // Active guardians formatted
    });
  });

  it('updates data when refresh button is clicked', async () => {
    render(<Dashboard />);
    
    // Wait for initial load
    await waitFor(() => {
      expect(screen.getByText('Safe')).toBeInTheDocument();
    });
    
    // Clear previous calls
    jest.clearAllMocks();
    
    // Mock updated data
    mockApi.getDashboardMetrics.mockResolvedValue({
      ...mockResponses.metrics,
      data: { ...mockResponses.metrics.data, safetyLevel: 'Alert' },
    });
    
    // Click refresh
    const refreshButton = screen.getByRole('button', { name: /refresh/i });
    fireEvent.click(refreshButton);
    
    // Verify API was called
    await waitFor(() => {
      expect(mockApi.getDashboardMetrics).toHaveBeenCalledTimes(1);
    });
  });

  it('shows loading state on refresh', async () => {
    render(<Dashboard />);
    
    await waitFor(() => {
      expect(screen.getByText('Safe')).toBeInTheDocument();
    });
    
    // Mock slow response
    mockApi.getDashboardMetrics.mockImplementation(
      () => new Promise(resolve => 
        setTimeout(() => resolve(mockResponses.metrics), 1000)
      )
    );
    
    const refreshButton = screen.getByRole('button', { name: /refresh/i });
    fireEvent.click(refreshButton);
    
    // Check for loading state (disabled button)
    expect(refreshButton).toBeDisabled();
  });

  it('displays last updated timestamp', async () => {
    render(<Dashboard />);
    
    await waitFor(() => {
      expect(screen.getByText(/last updated:/i)).toBeInTheDocument();
    });
  });

  it('handles API errors gracefully', async () => {
    mockApi.getDashboardMetrics.mockRejectedValue(new Error('API Error'));
    
    render(<Dashboard />);
    
    await waitFor(() => {
      expect(screen.getByText(/failed to load dashboard data/i)).toBeInTheDocument();
      expect(screen.getByText('Try Again')).toBeInTheDocument();
    });
  });
});