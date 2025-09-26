import React, { useMemo } from 'react';
import { AlertDetailModal } from './AlertDetailModal';
import { Alert } from '../types';
import { formatTime } from '../utils/format';

interface RealTimeAlertsProps {
  alerts: Alert[];
  className?: string;
}

const severityStyles = {
  LOW: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  MEDIUM: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  HIGH: 'bg-red-100 text-red-800 border-red-200',
};

const severityIcons = {
  LOW: '🟨',
  MEDIUM: '🟡',
  HIGH: '🔴',
};

export const RealTimeAlerts: React.FC<RealTimeAlertsProps> = ({ 
  alerts, 
  className = '' 
}) => {
  const [selectedAlert, setSelectedAlert] = React.useState<Alert | null>(null);

  const sortedAlerts = useMemo(() => {
    return [...alerts]
      .sort((a, b) => new Date(b.timeISO).getTime() - new Date(a.timeISO).getTime())
      .slice(0, 50); // Keep max 50 items
  }, [alerts]);

  const handleAlertClick = (alert: Alert) => {
    setSelectedAlert(alert);
  };

  const handleCloseModal = () => {
    setSelectedAlert(null);
  };

  return (
    <>
      <div className={`w-80 ${className}`}>
        <div className="sticky top-0 bg-white rounded-lg shadow-sm border border-gray-200 max-h-screen flex flex-col">
          <div className="p-4 border-b border-gray-200 bg-gray-50 rounded-t-lg">
            <h3 className="text-lg font-semibold text-gray-900">Safety Alerts</h3>
            <p className="text-sm text-gray-600 mt-1">
              {sortedAlerts.length} safety notifications • Click for details
            </p>
          </div>
          
          <div 
            className="flex-1 overflow-y-auto p-0 min-h-0"
            style={{ maxHeight: 'calc(100vh - 120px)' }}
            role="log"
            aria-live="polite"
            aria-label="Safety alerts list"
          >
            {sortedAlerts.length === 0 ? (
              <div className="p-4 text-center text-gray-500">
                <div className="text-2xl mb-2">💚</div>
                <p>All safe - no alerts</p>
              </div>
            ) : (
              <div className="space-y-0">
                {sortedAlerts.map((alert, index) => (
                  <div
                    key={alert.id}
                    className={`p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors duration-150 cursor-pointer focus:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset ${
                      index === 0 ? 'bg-blue-50' : ''
                    }`}
                    role="button"
                    tabIndex={0}
                    onClick={() => handleAlertClick(alert)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleAlertClick(alert);
                      }
                    }}
                    aria-label={`View details for ${alert.title}`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <span
                        className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${
                          severityStyles[alert.severity]
                        }`}
                        aria-label={`${alert.severity} severity alert`}
                      >
                        <span className="mr-1" aria-hidden="true">
                          {severityIcons[alert.severity]}
                        </span>
                        {alert.severity}
                      </span>
                      <time 
                        className="text-xs text-gray-500"
                        dateTime={alert.timeISO}
                        title={new Date(alert.timeISO).toLocaleString()}
                      >
                        {formatTime(alert.timeISO)}
                      </time>
                    </div>
                    
                    <p className="text-sm text-gray-900 leading-tight">
                      {alert.title}
                    </p>
                    
                    {/* Click indicator */}
                    <div className="mt-2 text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
                      Click for details →
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Alert Detail Modal */}
      {selectedAlert && (
        <AlertDetailModal
          alert={selectedAlert}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
};