import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  Heart,
  Users, 
  ShieldCheck,
  Users as Guardians,
  RefreshCw 
} from 'lucide-react';
import { api } from '../services/api';
import { DashboardMetrics, TrafficDataPoint, IncidentData, Alert } from '../types';
import { formatNumber, formatLastUpdated } from '../utils/format';
import { useInterval } from '../hooks/useInterval';
import { KpiCard } from './KpiCard';
import { ProgressBar } from './ProgressBar';
import { RealTimeAlerts } from './RealTimeAlerts';
import { TrafficChart } from './charts/TrafficChart';
import { IncidentsChart } from './charts/IncidentsChart';

interface DashboardState {
  metrics: DashboardMetrics | null;
  trafficData: TrafficDataPoint[];
  incidentsData: IncidentData[];
  alerts: Alert[];
  isLoading: boolean;
  lastUpdated: Date | null;
  error: string | null;
}

export const Dashboard: React.FC = () => {
  const [state, setState] = useState<DashboardState>({
    metrics: null,
    trafficData: [],
    incidentsData: [],
    alerts: [],
    isLoading: true,
    lastUpdated: null,
    error: null,
  });

  const loadDashboardData = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, isLoading: true, error: null }));
      
      const [metricsResponse, trafficResponse, incidentsResponse, alertsResponse] = 
        await Promise.all([
          api.getDashboardMetrics(),
          api.getTrafficData('24h'),
          api.getIncidentsData(),
          api.getAlerts(),
        ]);

      setState(prev => ({
        ...prev,
        metrics: metricsResponse.data,
        trafficData: trafficResponse.data,
        incidentsData: incidentsResponse.data,
        alerts: alertsResponse.data,
        isLoading: false,
        lastUpdated: new Date(),
      }));
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: 'Failed to load dashboard data',
      }));
    }
  }, []);

  // Initial data load
  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  // Auto-refresh alerts every 30 seconds (optional, easily disabled)
  useInterval(
    useCallback(async () => {
      try {
        const alertsResponse = await api.getAlerts();
        setState(prev => ({
          ...prev,
          alerts: alertsResponse.data,
        }));
      } catch (error) {
        console.error('Failed to refresh alerts:', error);
      }
    }, []),
    30000 // 30 seconds - set to null to disable
  );

  const handleRefresh = useCallback(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  const safetyProgressColor = useMemo(() => {
    if (!state.metrics) return 'blue';
    if (state.metrics.safetyProgress >= 80) return 'green';
    if (state.metrics.safetyProgress >= 60) return 'yellow';
    return 'green';
  }, [state.metrics?.safetyProgress]);

  if (state.error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-xl mb-2">⚠️</div>
          <p className="text-gray-600">{state.error}</p>
          <button
            onClick={handleRefresh}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-full px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">
              Safeguard AI Dashboard
            </h1>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Heart className="h-4 w-4 text-pink-500" />
              <span>Protecting Women & Children Online</span>
            </div>
            <div className="flex items-center space-x-4">
              {state.lastUpdated && (
                <span className="text-sm text-gray-500">
                  Last updated: {formatLastUpdated(state.lastUpdated)}
                </span>
              )}
              <button
                onClick={handleRefresh}
                disabled={state.isLoading}
                className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Refresh dashboard data"
              >
                <RefreshCw 
                  className={`h-4 w-4 mr-2 ${state.isLoading ? 'animate-spin' : ''}`} 
                  aria-hidden="true" 
                />
                Refresh
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile App Demo Button */}
      <div className="max-w-full px-6 py-2 bg-blue-50 border-b border-blue-200">
        <div className="flex items-center justify-center">
          <p className="text-sm text-blue-800 mr-4">
            📱 View Mobile Reporting App Demo
          </p>
          <button
            onClick={() => window.open('/mobile-app-demo', '_blank')}
            className="px-4 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
          >
            Open Mobile Demo
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-full px-6 py-6">
        <div className="flex gap-6">
          {/* Left Column - Main Content */}
          <div className="flex-1 min-w-0">
            {/* KPI Cards */}
            <section 
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8"
              aria-label="Safety monitoring indicators"
            >
              <KpiCard
                title="Safety Level"
                value={state.metrics?.safetyLevel || '—'}
                icon={Heart}
                extra={
                  state.metrics && (
                    <ProgressBar
                      value={state.metrics.safetyProgress}
                      color={safetyProgressColor}
                      className="mt-2"
                    />
                  )
                }
              />
              <KpiCard
                title="Safe Contacts"
                value={state.metrics ? formatNumber(state.metrics.safeContacts) : '—'}
                icon={Users}
                trend={{ value: 8.7, direction: 'up' }}
              />
              <KpiCard
                title="Threats Blocked"
                value={state.metrics?.blockedThreats || '—'}
                icon={ShieldCheck}
                trend={{ value: 15.2, direction: 'up' }}
              />
              <KpiCard
                title="Active Guardians"
                value={state.metrics ? formatNumber(state.metrics.activeGuardians) : '—'}
                icon={Guardians}
                trend={{ value: 12.3, direction: 'up' }}
              />
            </section>

            {/* Charts */}
            <section 
              className="grid grid-cols-1 xl:grid-cols-2 gap-6"
              aria-label="Safety monitoring charts"
            >
              <TrafficChart 
                data={state.trafficData} 
                className="xl:col-span-2"
              />
              <IncidentsChart 
                data={state.incidentsData}
                className="xl:col-span-2"
              />
            </section>
          </div>

          {/* Right Column - Alerts */}
          <aside aria-label="Real-time safety alerts">
            <RealTimeAlerts alerts={state.alerts} />
          </aside>
        </div>
      </main>
    </div>
  );
};