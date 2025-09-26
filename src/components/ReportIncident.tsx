import React, { useState } from 'react';
import { 
  AlertTriangle, 
  Shield, 
  Phone, 
  MessageSquare, 
  Camera, 
  Link, 
  MapPin, 
  User,
  Send,
  ArrowLeft,
  CheckCircle
} from 'lucide-react';
import { api } from '../services/api';
import { ReportSubmission } from '../types';

interface ReportIncidentProps {
  onBack: () => void;
  onReportSubmitted: (reportId: string) => void;
}

const incidentTypes = [
  {
    id: 'cyberbullying' as const,
    label: 'Cyberbullying',
    description: 'Someone is harassing, threatening, or bullying me online',
    icon: MessageSquare,
    color: 'bg-red-500',
  },
  {
    id: 'predator' as const,
    label: 'Inappropriate Contact',
    description: 'Someone is trying to contact me inappropriately or asking personal questions',
    icon: AlertTriangle,
    color: 'bg-orange-500',
  },
  {
    id: 'inappropriate_content' as const,
    label: 'Inappropriate Content',
    description: 'I received or saw inappropriate images, videos, or messages',
    icon: Shield,
    color: 'bg-purple-500',
  },
  {
    id: 'privacy_violation' as const,
    label: 'Privacy Violation',
    description: 'Someone shared my personal information or photos without permission',
    icon: User,
    color: 'bg-blue-500',
  },
  {
    id: 'sos' as const,
    label: 'Emergency (SOS)',
    description: 'I feel unsafe or in immediate danger',
    icon: Phone,
    color: 'bg-red-600',
  },
  {
    id: 'other' as const,
    label: 'Other Safety Concern',
    description: 'Something else that makes me feel unsafe online',
    icon: AlertTriangle,
    color: 'bg-gray-500',
  },
];

const platforms = [
  'Instagram', 'TikTok', 'WhatsApp', 'Discord', 'Snapchat', 
  'Facebook', 'YouTube', 'Twitter/X', 'Gaming Platform', 'Other'
];

export const ReportIncident: React.FC<ReportIncidentProps> = ({ onBack, onReportSubmitted }) => {
  const [currentStep, setCurrentStep] = useState<'select' | 'details' | 'submitting' | 'success'>('select');
  const [selectedType, setSelectedType] = useState<ReportSubmission['type'] | null>(null);
  const [formData, setFormData] = useState<Partial<ReportSubmission>>({
    isAnonymous: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [reportId, setReportId] = useState<string>('');

  const handleTypeSelect = (type: ReportSubmission['type']) => {
    setSelectedType(type);
    setFormData(prev => ({ 
      ...prev, 
      type,
      severity: type === 'sos' ? 'EMERGENCY' : 'MEDIUM'
    }));
    setCurrentStep('details');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedType || !formData.description?.trim()) return;

    setIsSubmitting(true);
    try {
      const submission: ReportSubmission = {
        type: selectedType,
        severity: formData.severity || 'MEDIUM',
        description: formData.description.trim(),
        platform: formData.platform,
        location: formData.location,
        reporterAge: formData.reporterAge,
        isAnonymous: formData.isAnonymous || false,
      };

      const response = await api.submitReport(submission);
      setReportId(response.data.reportId);
      setCurrentStep('success');
      
      // Auto-navigate back after success
      setTimeout(() => {
        onReportSubmitted(response.data.reportId);
      }, 3000);
    } catch (error) {
      console.error('Failed to submit report:', error);
      alert('Failed to submit report. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedIncident = selectedType ? incidentTypes.find(t => t.id === selectedType) : null;

  // Success Screen
  if (currentStep === 'success') {
    return (
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-6 text-center">
        <div className="mb-6">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Report Submitted Successfully</h2>
          <p className="text-gray-600">
            Your report has been received and our safety team will review it immediately.
          </p>
        </div>
        
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
          <p className="text-sm text-green-800">
            Report ID: <span className="font-mono">{reportId}</span>
          </p>
          <p className="text-xs text-green-600 mt-1">
            Save this ID to check the status of your report
          </p>
        </div>

        {selectedType === 'sos' && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-red-800 font-medium">
              🚨 Emergency services have been notified
            </p>
            <p className="text-xs text-red-600 mt-1">
              If you're in immediate danger, please call emergency services directly
            </p>
          </div>
        )}

        <button
          onClick={() => onReportSubmitted(reportId)}
          className="w-full bg-pink-600 text-white py-2 px-4 rounded-lg hover:bg-pink-700 transition-colors"
        >
          Done
        </button>
      </div>
    );
  }

  // Incident Type Selection
  if (currentStep === 'select') {
    return (
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center mb-4">
            <button 
              onClick={onBack}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors mr-3"
            >
              <ArrowLeft className="h-5 w-5 text-gray-600" />
            </button>
            <h2 className="text-xl font-semibold text-gray-900">Report an Incident</h2>
          </div>
          <p className="text-gray-600 text-sm">
            What type of incident would you like to report? Select the option that best describes your situation.
          </p>
        </div>

        <div className="p-6 space-y-3">
          {incidentTypes.map((incident) => {
            const IconComponent = incident.icon;
            return (
              <button
                key={incident.id}
                onClick={() => handleTypeSelect(incident.id)}
                className="w-full flex items-start p-4 border border-gray-200 rounded-lg hover:border-pink-300 hover:bg-pink-50 transition-colors text-left"
              >
                <div className={`p-2 rounded-lg ${incident.color} mr-4 flex-shrink-0`}>
                  <IconComponent className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">{incident.label}</h3>
                  <p className="text-sm text-gray-600">{incident.description}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="p-6 bg-blue-50 border-t border-blue-200">
          <div className="flex items-center text-blue-800">
            <Shield className="h-4 w-4 mr-2" />
            <p className="text-sm font-medium">Your safety is our priority</p>
          </div>
          <p className="text-xs text-blue-600 mt-1">
            All reports are confidential and reviewed by trained safety professionals.
          </p>
        </div>
      </div>
    );
  }

  // Report Details Form
  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center mb-4">
          <button 
            onClick={() => setCurrentStep('select')}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors mr-3"
          >
            <ArrowLeft className="h-5 w-5 text-gray-600" />
          </button>
          <h2 className="text-xl font-semibold text-gray-900">Report Details</h2>
        </div>
        
        {selectedIncident && (
          <div className="flex items-center p-3 bg-gray-50 rounded-lg">
            <div className={`p-2 rounded-lg ${selectedIncident.color} mr-3`}>
              <selectedIncident.icon className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-medium text-gray-900">{selectedIncident.label}</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Severity Level */}
        {selectedType !== 'sos' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              How serious is this situation?
            </label>
            <div className="space-y-2">
              {[
                { value: 'LOW' as const, label: 'Minor concern', color: 'text-green-600' },
                { value: 'MEDIUM' as const, label: 'Concerning situation', color: 'text-yellow-600' },
                { value: 'HIGH' as const, label: 'Very concerning/urgent', color: 'text-red-600' },
              ].map((option) => (
                <label key={option.value} className="flex items-center">
                  <input
                    type="radio"
                    name="severity"
                    value={option.value}
                    checked={formData.severity === option.value}
                    onChange={(e) => setFormData(prev => ({ ...prev, severity: e.target.value as any }))}
                    className="mr-3 text-pink-600"
                  />
                  <span className={`text-sm ${option.color} font-medium`}>{option.label}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tell us what happened *
          </label>
          <textarea
            value={formData.description || ''}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            placeholder="Describe the incident in as much detail as you feel comfortable sharing..."
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
            rows={4}
            required
          />
        </div>

        {/* Platform */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Where did this happen?
          </label>
          <select
            value={formData.platform || ''}
            onChange={(e) => setFormData(prev => ({ ...prev, platform: e.target.value }))}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
          >
            <option value="">Select platform (optional)</option>
            {platforms.map(platform => (
              <option key={platform} value={platform}>{platform}</option>
            ))}
          </select>
        </div>

        {/* Age */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Your age (helps us provide appropriate support)
          </label>
          <select
            value={formData.reporterAge || ''}
            onChange={(e) => setFormData(prev => ({ ...prev, reporterAge: parseInt(e.target.value) || undefined }))}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
          >
            <option value="">Select age range (optional)</option>
            <option value="8">8-10 years</option>
            <option value="12">11-13 years</option>
            <option value="15">14-17 years</option>
            <option value="20">18-25 years</option>
            <option value="30">26-35 years</option>
            <option value="40">36+ years</option>
          </select>
        </div>

        {/* Anonymous Reporting */}
        <div className="flex items-start">
          <input
            type="checkbox"
            id="anonymous"
            checked={formData.isAnonymous || false}
            onChange={(e) => setFormData(prev => ({ ...prev, isAnonymous: e.target.checked }))}
            className="mt-1 mr-3 text-pink-600"
          />
          <label htmlFor="anonymous" className="text-sm text-gray-700">
            <span className="font-medium">Submit anonymously</span>
            <span className="block text-gray-500">We won't collect any identifying information</span>
          </label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting || !formData.description?.trim()}
          className="w-full bg-pink-600 text-white py-3 px-4 rounded-lg hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isSubmitting ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Submitting Report...
            </>
          ) : (
            <>
              <Send className="h-4 w-4 mr-2" />
              Submit Report
            </>
          )}
        </button>

        {selectedType === 'sos' && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-red-800 font-medium mb-1">
              🚨 Emergency Situation Detected
            </p>
            <p className="text-xs text-red-600">
              If you're in immediate physical danger, please call emergency services (911) directly.
              This report will be prioritized and reviewed immediately.
            </p>
          </div>
        )}
      </form>
    </div>
  );
};