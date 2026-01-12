'use client';

import { useState } from 'react';
import { BusinessMetrics, INDUSTRY_MULTIPLES } from '@/lib/equity-calculator';
import { formatCurrency } from '@/lib/utils';
import { Building2, TrendingUp, DollarSign } from 'lucide-react';

interface BusinessFormProps {
  onSubmit: (metrics: BusinessMetrics) => void;
}

export default function BusinessForm({ onSubmit }: BusinessFormProps) {
  const [formData, setFormData] = useState({
    currentRevenue: '',
    projectedRevenue: '',
    growthRate: '',
    industry: 'SaaS',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      currentRevenue: parseFloat(formData.currentRevenue),
      projectedRevenue: parseFloat(formData.projectedRevenue),
      growthRate: parseFloat(formData.growthRate),
      industry: formData.industry,
    });
  };

  const isValid =
    formData.currentRevenue &&
    formData.projectedRevenue &&
    formData.growthRate &&
    parseFloat(formData.currentRevenue) > 0;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-100 p-3 rounded-lg">
            <Building2 className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Business Metrics</h2>
            <p className="text-gray-600">Enter your company's financial information</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Industry */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Industry
            </label>
            <select
              value={formData.industry}
              onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {Object.keys(INDUSTRY_MULTIPLES).map((industry) => (
                <option key={industry} value={industry}>
                  {industry}
                </option>
              ))}
            </select>
            <p className="mt-2 text-sm text-gray-500">
              Typical valuation multiple:{' '}
              <span className="font-semibold text-blue-600">
                {INDUSTRY_MULTIPLES[formData.industry].min}x -{' '}
                {INDUSTRY_MULTIPLES[formData.industry].max}x revenue
              </span>
            </p>
          </div>

          {/* Current Revenue */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4" />
                Current Annual Revenue
              </div>
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
              <input
                type="number"
                value={formData.currentRevenue}
                onChange={(e) => setFormData({ ...formData, currentRevenue: e.target.value })}
                placeholder="1000000"
                className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            {formData.currentRevenue && (
              <p className="mt-2 text-sm text-gray-600">
                {formatCurrency(parseFloat(formData.currentRevenue))} ARR
              </p>
            )}
          </div>

          {/* Projected Revenue */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Projected Revenue (Next Year)
              </div>
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
              <input
                type="number"
                value={formData.projectedRevenue}
                onChange={(e) => setFormData({ ...formData, projectedRevenue: e.target.value })}
                placeholder="1500000"
                className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            {formData.projectedRevenue && (
              <p className="mt-2 text-sm text-gray-600">
                {formatCurrency(parseFloat(formData.projectedRevenue))} projected
              </p>
            )}
          </div>

          {/* Growth Rate */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Annual Growth Rate (%)
            </label>
            <div className="relative">
              <input
                type="number"
                value={formData.growthRate}
                onChange={(e) => setFormData({ ...formData, growthRate: e.target.value })}
                placeholder="50"
                step="0.1"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">%</span>
            </div>
            {formData.currentRevenue && formData.projectedRevenue && (
              <p className="mt-2 text-sm text-gray-600">
                Calculated growth:{' '}
                <span className="font-semibold">
                  {(
                    ((parseFloat(formData.projectedRevenue) -
                      parseFloat(formData.currentRevenue)) /
                      parseFloat(formData.currentRevenue)) *
                    100
                  ).toFixed(1)}
                  %
                </span>
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!isValid}
            className="w-full py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Continue to Shareholders
          </button>
        </form>
      </div>
    </div>
  );
}
