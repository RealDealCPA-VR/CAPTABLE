'use client';

import { DilutionResult, BusinessMetrics, Shareholder } from '@/lib/equity-calculator';
import { formatCurrency, formatPercent } from '@/lib/utils';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts';
import { Download, TrendingUp, Users, DollarSign, PieChart as PieChartIcon } from 'lucide-react';

interface ResultsDashboardProps {
  results: DilutionResult[];
  businessMetrics: BusinessMetrics;
  initialShareholders: Shareholder[];
  onReset: () => void;
}

const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#06b6d4', '#ec4899'];

export default function ResultsDashboard({
  results,
  businessMetrics,
  initialShareholders,
  onReset,
}: ResultsDashboardProps) {
  const finalResult = results[results.length - 1];

  // Prepare data for ownership chart
  const ownershipData = finalResult.capTable.map((entry, index) => ({
    name: entry.name,
    value: entry.ownership,
    shares: entry.shares,
    color: COLORS[index % COLORS.length],
  }));

  // Prepare data for dilution over rounds
  const dilutionData = results.map((result, index) => {
    const data: any = {
      round: result.round.name,
      valuation: result.companyValuation,
    };
    
    // Add each shareholder's ownership percentage
    result.capTable.forEach((entry) => {
      data[entry.name] = entry.ownership;
    });
    
    return data;
  });

  // Prepare data for valuation growth
  const valuationData = results.map((result) => ({
    round: result.round.name,
    preMoneyValuation: result.round.preMoneyValuation,
    postMoneyValuation: result.companyValuation,
    investment: result.round.investmentAmount,
  }));

  const exportToCSV = () => {
    const headers = ['Name', 'Type', 'Shares', 'Ownership %', 'Value'];
    const rows = finalResult.capTable.map((entry) => [
      entry.name,
      entry.type,
      entry.shares,
      entry.ownership.toFixed(2),
      entry.value.toFixed(2),
    ]);

    const csv = [
      headers.join(','),
      ...rows.map((row) => row.join(',')),
      '',
      `Total Shares,${finalResult.totalShares}`,
      `Company Valuation,${finalResult.companyValuation}`,
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cap-table.csv';
    a.click();
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-4">Equity Analysis Results</h1>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-5 h-5" />
              <p className="text-blue-100">Final Valuation</p>
            </div>
            <p className="text-3xl font-bold">{formatCurrency(finalResult.companyValuation)}</p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-5 h-5" />
              <p className="text-blue-100">Total Shareholders</p>
            </div>
            <p className="text-3xl font-bold">{finalResult.capTable.length}</p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5" />
              <p className="text-blue-100">Funding Rounds</p>
            </div>
            <p className="text-3xl font-bold">{results.length}</p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <PieChartIcon className="w-5 h-5" />
              <p className="text-blue-100">Total Shares</p>
            </div>
            <p className="text-3xl font-bold">{finalResult.totalShares.toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* Cap Table */}
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Final Cap Table</h2>
          <button
            onClick={exportToCSV}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Name</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Type</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Shares</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Ownership</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Value</th>
              </tr>
            </thead>
            <tbody>
              {finalResult.capTable.map((entry, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-900">{entry.name}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                        entry.type === 'founder'
                          ? 'bg-blue-100 text-blue-700'
                          : entry.type === 'investor'
                          ? 'bg-green-100 text-green-700'
                          : entry.type === 'employee'
                          ? 'bg-purple-100 text-purple-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {entry.type}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right text-gray-700">
                    {entry.shares.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-right font-semibold text-gray-900">
                    {formatPercent(entry.ownership)}
                  </td>
                  <td className="py-3 px-4 text-right font-semibold text-gray-900">
                    {formatCurrency(entry.value)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-gray-200 font-bold">
                <td className="py-3 px-4" colSpan={2}>
                  Total
                </td>
                <td className="py-3 px-4 text-right">{finalResult.totalShares.toLocaleString()}</td>
                <td className="py-3 px-4 text-right">100.00%</td>
                <td className="py-3 px-4 text-right">
                  {formatCurrency(finalResult.companyValuation)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Ownership Pie Chart */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Ownership Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={ownershipData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value.toFixed(1)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {ownershipData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `${value.toFixed(2)}%`} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Valuation Growth */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Valuation Growth</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={valuationData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="round" />
              <YAxis tickFormatter={(value) => `$${(value / 1000000).toFixed(1)}M`} />
              <Tooltip formatter={(value: number) => formatCurrency(value)} />
              <Legend />
              <Bar dataKey="preMoneyValuation" fill="#8b5cf6" name="Pre-Money" />
              <Bar dataKey="postMoneyValuation" fill="#3b82f6" name="Post-Money" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Dilution Over Rounds */}
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Ownership Dilution Over Rounds</h3>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={dilutionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="round" />
            <YAxis tickFormatter={(value) => `${value.toFixed(0)}%`} />
            <Tooltip formatter={(value: number) => `${value.toFixed(2)}%`} />
            <Legend />
            {initialShareholders.map((sh, index) => (
              <Line
                key={sh.id}
                type="monotone"
                dataKey={sh.name}
                stroke={COLORS[index % COLORS.length]}
                strokeWidth={2}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Round Details */}
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Round Details</h3>
        <div className="space-y-4">
          {results.map((result, index) => (
            <div key={index} className="p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-lg text-gray-900">{result.round.name}</h4>
                <span className="text-sm text-gray-500">Round {index + 1}</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Investment</p>
                  <p className="font-semibold text-gray-900">
                    {formatCurrency(result.round.investmentAmount)}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600">Pre-Money</p>
                  <p className="font-semibold text-gray-900">
                    {formatCurrency(result.round.preMoneyValuation)}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600">Post-Money</p>
                  <p className="font-semibold text-gray-900">
                    {formatCurrency(result.companyValuation)}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600">Price/Share</p>
                  <p className="font-semibold text-gray-900">
                    ${result.round.pricePerShare?.toFixed(4)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
