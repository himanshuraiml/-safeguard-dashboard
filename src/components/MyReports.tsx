import React, { useState, useEffect } from 'react';
import { ArrowLeft, Clock, CheckCircle, AlertTriangle, RefreshCw } from 'lucide-react';
import { api } from '../services/api';
import { IncidentReport } from '../types';
import { formatTime } from '../utils/format';

interface MyReportsProps {
  onBack: () => void;
}

const statusStyles = {
  submitted: { bg: 'bg-blue-100', text: 'text-blue-800', icon: Clock, label: 'Under Review' },
  reviewing: { bg: 'bg-yellow-100', text: 'text-yellow-800', icon: AlertTriangle, label: 'Being Reviewed' },
  action_taken: { bg: 'bg-green-100', text: 'text-green-800', icon: CheckCircle, label: 'Action Taken' },
  resolved: { bg: 'bg-gray-100', text: 'text-gray-800', icon: CheckCircle, label: 'Resolved' },
};

const typeLabels = {
  cyberbullying: 'Cyberbullying',
  predator: 'Inappropriate Contact', 
  inappropriate_content: 'Inappropriate Content',
  privacy_violation: 'Privacy Violation',
  sos: 'Emergency (SOS)',
  other: 'Other Safety Concern',
};

const severityStyles = {
  LOW: 'bg-green-100 text-green-800',
  MEDIUM: 'bg-yellow-100 text-yellow-800', 
  HIGH: 'bg-red-100 text-red-800',
  EMERGENCY: 'bg-red-200 text-red-900 font-bold',
};

export const MyReports: React.FC<MyReportsProps> = ({ onBack }) => {
  const [reports, setReports] = useState<IncidentReport[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadReports = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await api.getMyReports();
      setReports(response.data);
    } catch (err) {
      setError('Failed to load reports');
      console.error('Failed to load reports:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadReports();
  }, []);

  if (isLoading) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-center mb-6">
          <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors mr-3">
            <ArrowLeft className="h-5 w-5 text-gray-600" />
          </button>
          <h2 className="text-xl font-semibold text-gray-900">My Reports</h2>
        </div>
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pink-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your reports...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors mr-3">
              <ArrowLeft className="h-5 w-5 text-gray-600" />
            </button>
            <h2 className="text-xl font-semibold text-gray-900">My Reports</h2>
          </div>
          <button
            onClick={loadReports}
            disabled={isLoading}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            title="Refresh reports"
          >
            <RefreshCw className={`h-4 w-4 text-gray-600 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
        </div>
        <p className="text-gray-600 text-sm">
          Track the status of your safety reports and see what actions have been taken.
        </p>
      </div>

      <div className="max-h-96 overflow-y-auto">
        {error ? (
          <div className="p-6 text-center">
            <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <p className="text-red-600 mb-4">{error}</p>
            <button
              onClick={loadReports}
              className="px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        ) : reports.length === 0 ? (
          <div className="p-6 text-center">
            <div className="text-4xl mb-4">📝</div>
            <p className="text-gray-600 mb-2">No reports yet</p>
            <p className="text-sm text-gray-500">
              Your submitted reports will appear here so you can track their progress.
            </p>
          </div>
        ) : (
          <div className="space-y-0">
            {reports.map((report) => {
              const statusStyle = statusStyles[report.status];
              const StatusIcon = statusStyle.icon;
              
              return (
                <div key={report.id} className="p-6 border-b border-gray-100 last:border-b-0">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900 mb-1">
                        {typeLabels[report.type]}
                      </h3>
                      <div className="flex items-center space-x-2">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${severityStyles[report.severity]}`}>
                          {report.severity}
                        </span>
                        {report.platform && (
                          <span className="text-xs text-gray-500">
                            on {report.platform}
                          </span>
                        )}
                      </div>
                    </div>
                    <time className="text-xs text-gray-500" title={new Date(report.reportedAt).toLocaleString()}>
                      {formatTime(report.reportedAt)}
                    </time>
                  </div>

                  <p className="text-sm text-gray-700 mb-4 line-clamp-2">
                    {report.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${statusStyle.bg} ${statusStyle.text}`}>
                      <StatusIcon className="h-3 w-3 mr-1" />
                      {statusStyle.label}
                    </div>
                    <div className="text-xs text-gray-400">
                      ID: {report.id.slice(-8)}
                    </div>
                  </div>

                  {report.status === 'action_taken' && (
                    <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-xs text-green-800">
                        ✅ Our safety team has taken action to protect you. The reported account/content has been reviewed and appropriate measures have been implemented.
                      </p>
                    </div>
                  )}

                  {report.status === 'resolved' && (
                    <div className="mt-3 p-3 bg-gray-50 border border-gray-200 rounded-lg">
                      <p className="text-xs text-gray-800">
                        ✅ This incident has been resolved. Thank you for reporting this safety concern.
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {reports.length > 0 && (
        <div className="p-6 bg-blue-50 border-t border-blue-200">
          <div className="flex items-start space-x-2">
            <AlertTriangle className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
            <div className="text-xs text-blue-800">
              <p className="font-medium mb-1">Need immediate help?</p>
              <p>If you're in danger, contact emergency services directly. For ongoing support, reach out to our safety team through the app's support section.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};