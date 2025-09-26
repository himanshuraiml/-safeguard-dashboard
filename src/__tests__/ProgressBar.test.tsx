import React from 'react';
import { render, screen } from '@testing-library/react';
import { ProgressBar } from '../components/ProgressBar';

describe('ProgressBar', () => {
  it('displays correct width based on progress value', () => {
    const { rerender } = render(<ProgressBar value={45} />);
    
    const progressBar = screen.getByRole('progressbar');
    expect(progressBar).toHaveAttribute('aria-valuenow', '45');
    expect(progressBar).toHaveAttribute('aria-valuemax', '100');
    
    const progressFill = progressBar.querySelector('div');
    expect(progressFill).toHaveStyle('width: 45%');
    
    // Test different value
    rerender(<ProgressBar value={75} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '75');
    expect(progressBar.querySelector('div')).toHaveStyle('width: 75%');
  });

  it('handles edge cases correctly', () => {
    const { rerender } = render(<ProgressBar value={150} max={100} />);
    
    // Should cap at 100%
    expect(screen.getByRole('progressbar').querySelector('div')).toHaveStyle('width: 100%');
    
    // Test negative value
    rerender(<ProgressBar value={-20} />);
    expect(screen.getByRole('progressbar').querySelector('div')).toHaveStyle('width: 0%');
  });

  it('shows label when showLabel is true', () => {
    render(<ProgressBar value={45} showLabel={true} />);
    expect(screen.getByText('45%')).toBeInTheDocument();
  });

  it('hides label when showLabel is false', () => {
    render(<ProgressBar value={45} showLabel={false} />);
    expect(screen.queryByText('45%')).not.toBeInTheDocument();
  });
});