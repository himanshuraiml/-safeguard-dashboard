import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { AlertDetailModal } from '../components/AlertDetailModal';
import { Alert } from '../types';

const mockAlert: Alert = {
  id: '1',
  title: 'Suspicious contact request blocked',
  timeISO: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
  severity: 'HIGH',
  details: {
    description: 'An unknown user attempted to initiate contact with suspicious behavior patterns.',
    affectedUser: 'Emma K.',
    platform: 'Instagram',
    location: 'Social Media',
    actionTaken: 'Contact request automatically blocked',
    riskLevel: 'High - Potential predatory contact attempt',
    recommendations: [
      'Review privacy settings with family member',
      'Discuss safe online communication practices',
    ],
  },
};

const mockOnClose = jest.fn();

describe('AlertDetailModal', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders alert details correctly', () => {
    render(<AlertDetailModal alert={mockAlert} onClose={mockOnClose} />);
    
    expect(screen.getByText('Safety Alert Details')).toBeInTheDocument();
    expect(screen.getByText('Suspicious contact request blocked')).toBeInTheDocument();
    expect(screen.getByText('An unknown user attempted to initiate contact with suspicious behavior patterns.')).toBeInTheDocument();
    expect(screen.getByText('Emma K.')).toBeInTheDocument();
    expect(screen.getByText('Instagram')).toBeInTheDocument();
    expect(screen.getByText('Contact request automatically blocked')).toBeInTheDocument();
  });

  it('displays severity badge correctly', () => {
    render(<AlertDetailModal alert={mockAlert} onClose={mockOnClose} />);
    
    expect(screen.getByText('HIGH')).toBeInTheDocument();
    expect(screen.getByText('🔴')).toBeInTheDocument();
  });

  it('shows recommendations when provided', () => {
    render(<AlertDetailModal alert={mockAlert} onClose={mockOnClose} />);
    
    expect(screen.getByText('Safety Recommendations')).toBeInTheDocument();
    expect(screen.getByText('Review privacy settings with family member')).toBeInTheDocument();
    expect(screen.getByText('Discuss safe online communication practices')).toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', () => {
    render(<AlertDetailModal alert={mockAlert} onClose={mockOnClose} />);
    
    const closeButton = screen.getByRole('button', { name: /close alert details/i });
    fireEvent.click(closeButton);
    
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when backdrop is clicked', () => {
    render(<AlertDetailModal alert={mockAlert} onClose={mockOnClose} />);
    
    const backdrop = screen.getByRole('dialog');
    fireEvent.click(backdrop);
    
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it('does not close when modal content is clicked', () => {
    render(<AlertDetailModal alert={mockAlert} onClose={mockOnClose} />);
    
    const modalContent = screen.getByText('Safety Alert Details').closest('div');
    fireEvent.click(modalContent!);
    
    expect(mockOnClose).not.toHaveBeenCalled();
  });

  it('handles alerts without optional fields', () => {
    const minimalAlert: Alert = {
      ...mockAlert,
      details: {
        description: 'Basic incident description',
        actionTaken: 'Basic action taken',
        riskLevel: 'Medium',
      },
    };

    render(<AlertDetailModal alert={minimalAlert} onClose={mockOnClose} />);
    
    expect(screen.getByText('Basic incident description')).toBeInTheDocument();
    expect(screen.getByText('Basic action taken')).toBeInTheDocument();
    expect(screen.queryByText('Affected User')).not.toBeInTheDocument();
    expect(screen.queryByText('Safety Recommendations')).not.toBeInTheDocument();
  });
});