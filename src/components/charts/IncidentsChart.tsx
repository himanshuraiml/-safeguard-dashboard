import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { IncidentData } from '../../types';

interface IncidentsChartProps {
  data: IncidentData[];
  className?: string;
}

export const IncidentsChart: React.FC<IncidentsChartProps> = ({ data, className = '' }) => {
  const total = useMemo(() => data.reduce((sum, item) => sum + item.count, 0), [data]);
  
  const chartData = useMemo(() => {
    return data.map(item => ({
      ...item,
      percentage: ((item.count / total) * 100).toFixed(1),
    }));
  }, [data, total]);

  return (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-200 p-6 ${className}`}>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Safety Threats Breakdown</h3>
      
      {/* Screen reader summary */}
      <div className="sr-only">
        Safety threat types breakdown: {data.map(item => `${item.category}: ${item.count}`).join(', ')}. 
        Total threats handled: {total}
      </div>
      
      <div className="flex items-center space-x-6">
        <div className="h-48 w-48" aria-hidden="true">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={80}
                paddingAngle={2}
                dataKey="count"
                isAnimationActive={false}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e5e5',
                  borderRadius: '6px',
                  fontSize: '12px',
                }}
                formatter={(value: number, name: string, props: any) => [
                  `${value} (${props.payload.percentage}%)`,
                  props.payload.category
                ]}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        
        <div className="flex-1 space-y-3">
          {chartData.map((item, index) => (
            <div key={item.category} className="flex items-center justify-between">
              <div className="flex items-center">
                <div 
                  className="w-3 h-3 rounded-full mr-3"
                  style={{ backgroundColor: item.color }}
                  aria-hidden="true"
                />
                <span className="text-sm font-medium text-gray-700">{item.category}</span>
              </div>
              <div className="text-sm text-gray-600">
                {item.count} ({item.percentage}%)
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="text-center text-sm text-gray-600">
          Total Threats Handled: <span className="font-semibold text-gray-900">{total}</span>
        </div>
      </div>
    </div>
  );
};