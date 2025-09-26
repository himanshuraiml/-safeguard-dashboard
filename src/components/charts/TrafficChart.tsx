import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrafficDataPoint } from '../../types';

interface TrafficChartProps {
  data: TrafficDataPoint[];
  className?: string;
}

export const TrafficChart: React.FC<TrafficChartProps> = ({ data, className = '' }) => {
  const chartData = useMemo(() => {
    return data.map(point => ({
      time: new Date(point.timestamp).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      users: point.users,
      threats: point.threats,
      timestamp: point.timestamp,
    }));
  }, [data]);

  const maxUsers = useMemo(() => Math.max(...data.map(d => d.users)), [data]);
  const maxThreats = useMemo(() => Math.max(...data.map(d => d.threats)), [data]);

  return (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-200 p-6 ${className}`}>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Family Activity Overview (24h)</h3>
      
      {/* Screen reader summary */}
      <div className="sr-only">
        Activity chart showing family member online activity and threats blocked over the last 24 hours. 
        Peak activity: {maxUsers.toLocaleString()}, Threats blocked: {maxThreats}
      </div>
      
      <div className="h-64" aria-hidden="true">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={chartData}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="time" 
              tick={{ fontSize: 12 }}
              tickLine={{ stroke: '#e5e5e5' }}
              axisLine={{ stroke: '#e5e5e5' }}
            />
            <YAxis 
              tick={{ fontSize: 12 }}
              tickLine={{ stroke: '#e5e5e5' }}
              axisLine={{ stroke: '#e5e5e5' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e5e5e5',
                borderRadius: '6px',
                fontSize: '12px',
              }}
              labelStyle={{ color: '#374151' }}
            />
            <Line 
              type="monotone" 
              dataKey="users" 
              stroke="#ec4899" 
              strokeWidth={2}
              dot={false}
              name="Family Activity"
              isAnimationActive={false}
            />
            <Line 
              type="monotone" 
              dataKey="threats" 
              stroke="#10b981" 
              strokeWidth={2}
              dot={false}
              name="Threats Blocked"
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      
      <div className="flex items-center justify-center mt-4 space-x-6 text-sm">
        <div className="flex items-center">
          <div className="w-3 h-3 bg-pink-500 rounded-full mr-2"></div>
          <span className="text-gray-600">Family Activity</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 bg-emerald-500 rounded-full mr-2"></div>
          <span className="text-gray-600">Threats Blocked</span>
        </div>
      </div>
    </div>
  );
};