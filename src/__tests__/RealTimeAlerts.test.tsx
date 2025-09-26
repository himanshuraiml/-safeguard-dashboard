import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { RealTimeAlerts } from '../components/RealTimeAlerts';
import { Alert } from '../types';

const mockAlerts: Alert[] = [
  {
    id: '1',
    title: 'Suspicious contact request blocked',
    timeISO: new Date(Date.now() - 5 * 60 * 1000).toISOString(), // 5 minutes ago
    severity: 'HIGH',
    details: {
      description: 'Test description',
      actionTaken: 'Test action',
      riskLevel: 'High',
    },
  },
  {
    id: '2',
    title: 'Inappropriate content filtered',
    timeISO: new Date(Date.now() - 10 * 60 * 1000).toISOString(), // 10 minutes ago
    severity: 'LOW',
    details: {
      description: 'Test description 2',
      actionTaken: 'Test action 2',
      riskLevel: 'Low',
    },
  },
];

describe('RealTimeAlerts', () => {
  it('displays scrollable list of alerts', () => {
    render(<RealTimeAlerts alerts={mockAlerts} />);
    
    expect(screen.getByText('Safety Alerts')).toBeInTheDocument();
    expect(screen.getByText('2 safety notifications • Click for details')).toBeInTheDocument();
    expect(screen.getByText('Suspicious contact request blocked')).toBeInTheDocument();
    expect(screen.getByText('Inappropriate content filtered')).toBeInTheDocument();
  });

  it('shows correct severity badges', () => {
    render(<RealTimeAlerts alerts={mockAlerts} />);
    
    expect(screen.getByText('HIGH')).toBeInTheDocument();
    expect(screen.getByText('LOW')).toBeInTheDocument();
  });

  it('sorts alerts by time with newest first', () => {
    const alerts: Alert[] = [
      {
        id: '1',
        title: 'Older alert',
        timeISO: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
        severity: 'LOW',
      },
      {
        id: '2',
        title: 'Newer alert',
        timeISO: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
        severity: 'HIGH',
      },
    ];
    
    render(<RealTimeAlerts alerts={alerts} />);
    
    const alertElements = screen.getAllByRole('listitem');
    expect(alertElements[0]).toHaveTextContent('Newer alert');
    expect(alertElements[1]).toHaveTextContent('Older alert');
  });

  it('shows empty state when no alerts', () => {
    render(<RealTimeAlerts alerts={[]} />);
    
    expect(screen.getByText('All safe - no alerts')).toBeInTheDocument();
    expect(screen.getByText('0 safety notifications • Click for details')).toBeInTheDocument();
  });

  it('limits alerts to maximum of 50 items', () => {
    const manyAlerts: Alert[] = Array.from({ length: 60 }, (_, i) => ({
      id: `alert-${i}`,
      title: `Alert ${i}`,
      timeISO: new Date(Date.now() - i * 60 * 1000).toISOString(),
      severity: 'LOW' as const,
      details: {
        description: `Test description ${i}`,
        actionTaken: `Test action ${i}`,
        riskLevel: 'Low',
      },
    }));
    
    render(<RealTimeAlerts alerts={manyAlerts} />);
    
    const alertElements = screen.getAllByRole('button');
    expect(alertElements).toHaveLength(50);
  });

  it('opens modal when alert is clicked', () => {
    render(<RealTimeAlerts alerts={mockAlerts} />);
    
    const alertButton = screen.getByRole('button', { name: /view details for suspicious contact/i });
    fireEvent.click(alertButton);
    
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Safety Alert Details')).toBeInTheDocument();
    expect(screen.getByText('Test description')).toBeInTheDocument();
  });

  it('closes modal when close button is clicked', () => {
    render(<RealTimeAlerts alerts={mockAlerts} />);
    
    // Open modal
    const alertButton = screen.getByRole('button', { name: /view details for suspicious contact/i });
    fireEvent.click(alertButton);
    
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    
    // Close modal
    const closeButton = screen.getByRole('button', { name: /close alert details/i });
    fireEvent.click(closeButton);
    
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('opens modal with keyboard navigation', () => {
    render(<RealTimeAlerts alerts={mockAlerts} />);
    
    const alertButton = screen.getByRole('button', { name: /view details for suspicious contact/i });
    fireEvent.keyDown(alertButton, { key: 'Enter' });
    
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Safety Alert Details')).toBeInTheDocument();
  });
});