import React from 'react';
import { HistoryItem, Classification } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { TrendingUp, Users, AlertOctagon, CheckSquare } from 'lucide-react';

interface DashboardProps {
  history: HistoryItem[];
}

const COLORS = ['#10B981', '#EF4444', '#F59E0B', '#9CA3AF'];

export const Dashboard: React.FC<DashboardProps> = ({ history }) => {
  // Aggregate data for charts
  const classificationCounts = history.reduce((acc, item) => {
    acc[item.classification] = (acc[item.classification] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const pieData = [
    { name: 'True', value: classificationCounts[Classification.TRUE] || 0 },
    { name: 'False', value: classificationCounts[Classification.FALSE] || 0 },
    { name: 'Partially True', value: classificationCounts[Classification.PARTIALLY_TRUE] || 0 },
    { name: 'Unverifiable', value: classificationCounts[Classification.UNVERIFIABLE] || 0 },
  ].filter(d => d.value > 0);

  // Fake trend data for visual appeal (since history might be small)
  const trendData = [
    { name: 'Mon', Fake: 4, Real: 12 },
    { name: 'Tue', Fake: 7, Real: 15 },
    { name: 'Wed', Fake: 5, Real: 8 },
    { name: 'Thu', Fake: 10, Real: 20 },
    { name: 'Fri', Fake: 8, Real: 18 },
    { name: 'Sat', Fake: 12, Real: 14 },
    { name: 'Sun', Fake: 6, Real: 10 },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Total Checks" 
          value={history.length} 
          icon={<CheckSquare className="text-blue-500" />} 
        />
        <StatCard 
          title="Fake Content Detected" 
          value={classificationCounts[Classification.FALSE] || 0} 
          icon={<AlertOctagon className="text-red-500" />} 
        />
        <StatCard 
          title="Verified Real" 
          value={classificationCounts[Classification.TRUE] || 0} 
          icon={<TrendingUp className="text-green-500" />} 
        />
        <StatCard 
          title="Community Users" 
          value={142} 
          icon={<Users className="text-purple-500" />} 
          subtext="+12% this week"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">Analysis Distribution</h3>
          <div className="h-64">
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    fill="#8884d8"
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#fff' }}
                  />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-gray-500">No data available</div>
            )}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">Weekly Misinformation Trends</h3>
           <div className="h-64">
             <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="name" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#fff' }}
                  cursor={{fill: 'transparent'}}
                />
                <Legend />
                <Bar dataKey="Fake" fill="#EF4444" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Real" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
             </ResponsiveContainer>
           </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">Recent Checks</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 dark:bg-gray-900/50">
              <tr>
                <th className="px-6 py-3 font-medium text-gray-500 dark:text-gray-400">Content Snippet</th>
                <th className="px-6 py-3 font-medium text-gray-500 dark:text-gray-400">Result</th>
                <th className="px-6 py-3 font-medium text-gray-500 dark:text-gray-400">Confidence</th>
                <th className="px-6 py-3 font-medium text-gray-500 dark:text-gray-400">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {history.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-4 text-center text-gray-500">No checks performed yet.</td>
                </tr>
              ) : (
                history.slice(0, 5).map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                    <td className="px-6 py-4 text-gray-900 dark:text-gray-100 max-w-xs truncate">{item.text}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                        ${item.classification === Classification.TRUE ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' :
                          item.classification === Classification.FALSE ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300' :
                          'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
                        }`}>
                        {item.classification}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-500 dark:text-gray-400">{item.confidenceScore}%</td>
                    <td className="px-6 py-4 text-gray-500 dark:text-gray-400">
                      {new Date(item.timestamp).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, subtext }: { title: string, value: number, icon: React.ReactNode, subtext?: string }) => (
  <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 flex items-center space-x-4">
    <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
      <div className="w-6 h-6">{icon}</div>
    </div>
    <div>
      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
      <div className="flex items-baseline space-x-2">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{value}</h3>
        {subtext && <span className="text-xs text-green-500 font-medium">{subtext}</span>}
      </div>
    </div>
  </div>
);
