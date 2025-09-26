import React from 'react';
import { X, AlertTriangle, Shield, User, MapPin, Smartphone, Clock, CheckCircle } from 'lucide-react';
import { Alert } from '../types';
import { formatTime } from '../utils/format';

interface AlertDetailModalProps {
  alert: Alert;
  onClose: () => void;
}

const severityStyles = {
  LOW: {
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    text: 'text-emerald-800',
    icon: '🟢',
  },
  MEDIUM: {
    bg: 'bg-yellow-50',
    border: 'border-yellow-200',
    text: 'text-yellow-800',
    icon: '🟡',
  },
  HIGH: {
    bg: 'bg-red-50',
    border: 'border-red-200',
    text: 'text-red-800',
    icon: '🔴',
  },
};

export const AlertDetailModal: React.FC<AlertDetailModalProps> = ({
  alert,
  onClose,
}) => {
  const severityStyle = severityStyles[alert.severity];

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
      role="dialog"
      aria-labelledby="alert-modal-title"
      aria-describedby="alert-modal-description"
    >
      <div 
        className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <AlertTriangle className="h-6 w-6 text-red-500" />
            <h2 id="alert-modal-title" className="text-xl font-semibold text-gray-900">
              Safety Alert Details
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Close alert details"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Alert Title & Severity */}
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {alert.title}
              </h3>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  <time dateTime={alert.timeISO}>
                    {formatTime(alert.timeISO)} - {new Date(alert.timeISO).toLocaleDateString()}
                  </time>
                </div>
              </div>
            </div>
            <div className={`px-3 py-1 rounded-full text-sm font-medium border ${severityStyle.bg} ${severityStyle.border} ${severityStyle.text}`}>
              <span className="mr-1" aria-hidden="true">{severityStyle.icon}</span>
              {alert.severity}
            </div>
          </div>

          {/* Incident Details */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-2">Incident Description</h4>
            <p id="alert-modal-description" className="text-gray-700 leading-relaxed">
              {alert.details.description}
            </p>
          </div>

          {/* Key Information Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {alert.details.affectedUser && (
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <div className="flex items-center mb-2">
                  <User className="h-4 w-4 text-blue-600 mr-2" />
                  <h5 className="font-medium text-blue-900">Affected User</h5>
                </div>
                <p className="text-blue-800">{alert.details.affectedUser}</p>
              </div>
            )}

            {alert.details.platform && (
              <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                <div className="flex items-center mb-2">
                  <Smartphone className="h-4 w-4 text-purple-600 mr-2" />
                  <h5 className="font-medium text-purple-900">Platform</h5>
                </div>
                <p className="text-purple-800">{alert.details.platform}</p>
              </div>
            )}

            {alert.details.location && (
              <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                <div className="flex items-center mb-2">
                  <MapPin className="h-4 w-4 text-green-600 mr-2" />
                  <h5 className="font-medium text-green-900">Location</h5>
                </div>
                <p className="text-green-800">{alert.details.location}</p>
              </div>
            )}

            <div className="bg-indigo-50 rounded-lg p-4 border border-indigo-200">
              <div className="flex items-center mb-2">
                <AlertTriangle className="h-4 w-4 text-indigo-600 mr-2" />
                <h5 className="font-medium text-indigo-900">Risk Level</h5>
              </div>
              <p className="text-indigo-800">{alert.details.riskLevel}</p>
            </div>
          </div>

          {/* Action Taken */}
          <div className="bg-emerald-50 rounded-lg p-4 border border-emerald-200">
            <div className="flex items-center mb-2">
              <CheckCircle className="h-4 w-4 text-emerald-600 mr-2" />
              <h5 className="font-medium text-emerald-900">Action Taken</h5>
            </div>
            <p className="text-emerald-800">{alert.details.actionTaken}</p>
          </div>

          {/* Recommendations */}
          {alert.details.recommendations && alert.details.recommendations.length > 0 && (
            <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
              <div className="flex items-center mb-3">
                <Shield className="h-4 w-4 text-amber-600 mr-2" />
                <h5 className="font-medium text-amber-900">Safety Recommendations</h5>
              </div>
              <ul className="space-y-2">
                {alert.details.recommendations.map((recommendation, index) => (
                  <li key={index} className="flex items-start text-amber-800">
                    <span className="text-amber-600 mr-2 mt-0.5">•</span>
                    <span>{recommendation}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 rounded-b-lg flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};