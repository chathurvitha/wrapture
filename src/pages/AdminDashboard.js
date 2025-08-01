import React, { useState } from 'react';
import { Download, Filter, TrendingUp, Package, Users, Leaf } from 'lucide-react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const AdminDashboard = () => {
  const [dateRange, setDateRange] = useState('last30days');
  const [selectedMetric, setSelectedMetric] = useState('co2');

  const monthlyData = [
    { month: 'Jan', co2Saved: 145.2, decisions: 234, materials: 89, points: 12450 },
    { month: 'Feb', co2Saved: 167.8, decisions: 289, materials: 102, points: 15670 },
    { month: 'Mar', co2Saved: 189.4, decisions: 312, materials: 118, points: 18920 },
    { month: 'Apr', co2Saved: 203.6, decisions: 356, materials: 134, points: 21340 },
    { month: 'May', co2Saved: 234.1, decisions: 398, materials: 156, points: 24580 },
    { month: 'Jun', co2Saved: 267.9, decisions: 445, materials: 178, points: 28790 }
  ];

  const materialUsage = [
    { name: 'Recycled Cardboard', value: 42, color: '#8b5a3c', usage: 1247 },
    { name: 'Biodegradable Foam', value: 28, color: '#22c55e', usage: 832 },
    { name: 'Mushroom Packaging', value: 18, color: '#16a34a', usage: 534 },
    { name: 'Hemp Fiber', value: 12, color: '#15803d', usage: 356 }
  ];

  const recentDecisions = [
    { id: 1, seller: 'EcoStore123', product: 'Smartphone Case', oldMaterial: 'Plastic Bubble Wrap', newMaterial: 'Biodegradable Foam', co2Saved: 1.2, date: '2024-01-15', status: 'implemented' },
    { id: 2, seller: 'GreenGoods', product: 'Ceramic Mug', oldMaterial: 'Styrofoam', newMaterial: 'Mushroom Packaging', co2Saved: 2.8, date: '2024-01-15', status: 'pending' },
    { id: 3, seller: 'SustainableTech', product: 'Laptop', oldMaterial: 'Plastic Padding', newMaterial: 'Recycled Cardboard', co2Saved: 3.4, date: '2024-01-14', status: 'implemented' },
    { id: 4, seller: 'EcoFashion', product: 'T-Shirt', oldMaterial: 'Plastic Mailer', newMaterial: 'Reusable Bag', co2Saved: 0.8, date: '2024-01-14', status: 'implemented' },
    { id: 5, seller: 'NaturalBeauty', product: 'Skincare Set', oldMaterial: 'Foam Insert', newMaterial: 'Hemp Fiber', co2Saved: 1.6, date: '2024-01-13', status: 'pending' }
  ];

  const topSellers = [
    { name: 'EcoStore123', decisions: 45, co2Saved: 67.8, points: 4560 },
    { name: 'GreenGoods', decisions: 38, co2Saved: 52.3, points: 3890 },
    { name: 'SustainableTech', decisions: 34, co2Saved: 78.9, points: 4120 },
    { name: 'EcoFashion', decisions: 29, co2Saved: 34.5, points: 2980 },
    { name: 'NaturalBeauty', decisions: 26, co2Saved: 41.2, points: 3260 }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'implemented': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const generateReport = () => {
    // Mock PDF generation
    alert('Sustainability report generated! (This would download a PDF in a real implementation)');
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">🧾 Admin Dashboard</h1>
          <p className="text-gray-600">Monitor sustainability metrics and seller performance</p>
        </div>
        <div className="flex space-x-3">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="input"
          >
            <option value="last7days">Last 7 days</option>
            <option value="last30days">Last 30 days</option>
            <option value="last90days">Last 90 days</option>
            <option value="lastyear">Last year</option>
          </select>
          <button onClick={generateReport} className="btn btn-primary">
            <Download className="mr-2" />
            Export Report
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card text-center">
          <Package className="h-12 w-12 text-blue-500 mx-auto mb-3" />
          <div className="text-3xl font-bold text-blue-600">1,234</div>
          <div className="text-sm text-gray-600">Total Decisions</div>
          <div className="text-xs text-green-600 mt-1">↑ 12% from last month</div>
        </div>
        
        <div className="card text-center">
          <Leaf className="h-12 w-12 text-green-500 mx-auto mb-3" />
          <div className="text-3xl font-bold text-green-600">1,208 kg</div>
          <div className="text-sm text-gray-600">CO₂ Saved</div>
          <div className="text-xs text-green-600 mt-1">↑ 18% from last month</div>
        </div>
        
        <div className="card text-center">
          <Users className="h-12 w-12 text-purple-500 mx-auto mb-3" />
          <div className="text-3xl font-bold text-purple-600">456</div>
          <div className="text-sm text-gray-600">Active Sellers</div>
          <div className="text-xs text-green-600 mt-1">↑ 8% from last month</div>
        </div>
        
        <div className="card text-center">
          <TrendingUp className="h-12 w-12 text-yellow-500 mx-auto mb-3" />
          <div className="text-3xl font-bold text-yellow-600">89%</div>
          <div className="text-sm text-gray-600">Implementation Rate</div>
          <div className="text-xs text-green-600 mt-1">↑ 3% from last month</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Monthly Trends */}
        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Monthly Trends</h2>
            <select
              value={selectedMetric}
              onChange={(e) => setSelectedMetric(e.target.value)}
              className="input text-sm"
            >
              <option value="co2">CO₂ Saved</option>
              <option value="decisions">Decisions Made</option>
              <option value="materials">Materials Used</option>
              <option value="points">Points Awarded</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey={selectedMetric === 'co2' ? 'co2Saved' : selectedMetric} 
                stroke="#22c55e" 
                strokeWidth={3}
                dot={{ fill: '#22c55e', strokeWidth: 2, r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Material Usage */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Most Used Materials</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={materialUsage}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}%`}
              >
                {materialUsage.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Decisions */}
        <div className="lg:col-span-2 card">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Recent Packaging Decisions</h2>
            <button className="btn btn-secondary text-sm">
              <Filter className="mr-1" />
              Filter
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-2">Seller</th>
                  <th className="text-left py-2">Product</th>
                  <th className="text-left py-2">Change</th>
                  <th className="text-left py-2">CO₂ Saved</th>
                  <th className="text-left py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentDecisions.map((decision) => (
                  <tr key={decision.id} className="border-b border-gray-100">
                    <td className="py-3 font-medium text-gray-800">{decision.seller}</td>
                    <td className="py-3 text-gray-600">{decision.product}</td>
                    <td className="py-3">
                      <div className="text-xs">
                        <div className="text-red-600">From: {decision.oldMaterial}</div>
                        <div className="text-green-600">To: {decision.newMaterial}</div>
                      </div>
                    </td>
                    <td className="py-3 font-medium text-green-600">{decision.co2Saved} kg</td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(decision.status)}`}>
                        {decision.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Performers */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Top Performing Sellers</h2>
          <div className="space-y-3">
            {topSellers.map((seller, index) => (
              <div key={index} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <div className="font-medium text-gray-800">{seller.name}</div>
                  <div className="text-sm font-bold text-green-600">#{index + 1}</div>
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs text-gray-600">
                  <div>
                    <div className="font-medium">{seller.decisions}</div>
                    <div>Decisions</div>
                  </div>
                  <div>
                    <div className="font-medium">{seller.co2Saved}kg</div>
                    <div>CO₂ Saved</div>
                  </div>
                  <div>
                    <div className="font-medium">{seller.points}</div>
                    <div>Points</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;