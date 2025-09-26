import React, { useState } from 'react';
import { 
  Shield, 
  AlertTriangle, 
  Phone, 
  FileText, 
  ArrowLeft,
  Menu,
  Bell,
  Settings,
  HelpCircle,
  Heart
} from 'lucide-react';
import { ReportIncident } from './ReportIncident';
import { MyReports } from './MyReports';

type AppScreen = 'home' | 'report' | 'my-reports' | 'emergency';

const EmergencyScreen: React.FC<{ onBack: () => void }> = ({ onBack }) => (
  <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg">
    <div className="p-6 border-b border-gray-200">
      <div className="flex items-center mb-4">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors mr-3">
          <ArrowLeft className="h-5 w-5 text-gray-600" />
        </button>
        <h2 className="text-xl font-semibold text-red-900">Emergency Support</h2>
      </div>
    </div>

    <div className="p-6 space-y-6">
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex items-center mb-3">
          <Phone className="h-6 w-6 text-red-600 mr-3" />
          <h3 className="font-semibold text-red-900">Immediate Danger</h3>
        </div>
        <p className="text-red-800 text-sm mb-4">
          If you're in physical danger or need immediate help, call emergency services right away.
        </p>
        <button className="w-full bg-red-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-red-700 transition-colors">
          Call Emergency Services
        </button>
      </div>

      <div className="space-y-4">
        <div className="border border-gray-200 rounded-lg p-4">
          <h4 className="font-medium text-gray-900 mb-2">Crisis Text Line</h4>
          <p className="text-sm text-gray-600 mb-3">
            Free, confidential support 24/7 via text message
          </p>
          <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
            Text HOME to 741741
          </button>
        </div>

        <div className="border border-gray-200 rounded-lg p-4">
          <h4 className="font-medium text-gray-900 mb-2">National Cyber Safety Hotline</h4>
          <p className="text-sm text-gray-600 mb-3">
            Specialized support for cyber safety incidents
          </p>
          <button className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors">
            Call 1-800-SAFETY-1
          </button>
        </div>

        <div className="border border-gray-200 rounded-lg p-4">
          <h4 className="font-medium text-gray-900 mb-2">Online Chat Support</h4>
          <p className="text-sm text-gray-600 mb-3">
            Connect with a trained counselor online
          </p>
          <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
            Start Chat
          </button>
        </div>
      </div>
    </div>
  </div>
);

export const MobileReportingApp: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('home');

  const handleReportSubmitted = (reportId: string) => {
    console.log('Report submitted with ID:', reportId);
    setCurrentScreen('home');
  };

  // Home Screen
  if (currentScreen === 'home') {
    return (
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
        {/* App Header */}
        <div className="bg-gradient-to-r from-pink-500 to-pink-600 p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <Shield className="h-8 w-8 mr-3" />
              <h1 className="text-xl font-bold">SafeGuard</h1>
            </div>
            <div className="flex items-center space-x-3">
              <button className="p-2 hover:bg-pink-600 rounded-full transition-colors">
                <Bell className="h-5 w-5" />
              </button>
              <button className="p-2 hover:bg-pink-600 rounded-full transition-colors">
                <Settings className="h-5 w-5" />
              </button>
            </div>
          </div>
          <p className="text-pink-100 text-sm">
            Your safety companion - report incidents safely and get help when you need it
          </p>
        </div>

        {/* Quick Actions */}
        <div className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          
          <div className="space-y-4">
            {/* Report Incident */}
            <button
              onClick={() => setCurrentScreen('report')}
              className="w-full flex items-center p-4 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors text-left"
            >
              <div className="p-3 bg-red-500 rounded-lg mr-4">
                <AlertTriangle className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-1">Report an Incident</h3>
                <p className="text-sm text-gray-600">Report cyberbullying, threats, or inappropriate content</p>
              </div>
            </button>

            {/* Emergency Help */}
            <button
              onClick={() => setCurrentScreen('emergency')}
              className="w-full flex items-center p-4 bg-orange-50 border border-orange-200 rounded-lg hover:bg-orange-100 transition-colors text-left"
            >
              <div className="p-3 bg-orange-500 rounded-lg mr-4">
                <Phone className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-1">Emergency Help</h3>
                <p className="text-sm text-gray-600">Get immediate support if you're in danger</p>
              </div>
            </button>

            {/* My Reports */}
            <button
              onClick={() => setCurrentScreen('my-reports')}
              className="w-full flex items-center p-4 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors text-left"
            >
              <div className="p-3 bg-blue-500 rounded-lg mr-4">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-1">My Reports</h3>
                <p className="text-sm text-gray-600">Track your submitted reports and their status</p>
              </div>
            </button>
          </div>

          {/* Safety Tips */}
          <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center mb-3">
              <Heart className="h-5 w-5 text-green-600 mr-2" />
              <h3 className="font-medium text-green-900">Safety Tip</h3>
            </div>
            <p className="text-sm text-green-800">
              Never share personal information like your address, phone number, or school with people you meet online.
            </p>
          </div>

          {/* Support Section */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <button className="w-full flex items-center justify-center py-3 text-gray-600 hover:text-gray-800 transition-colors">
              <HelpCircle className="h-4 w-4 mr-2" />
              <span className="text-sm">Help & Support</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Other Screens
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      {currentScreen === 'report' && (
        <ReportIncident 
          onBack={() => setCurrentScreen('home')} 
          onReportSubmitted={handleReportSubmitted}
        />
      )}
      
      {currentScreen === 'my-reports' && (
        <MyReports onBack={() => setCurrentScreen('home')} />
      )}
      
      {currentScreen === 'emergency' && (
        <EmergencyScreen onBack={() => setCurrentScreen('home')} />
      )}
    </div>
  );
};