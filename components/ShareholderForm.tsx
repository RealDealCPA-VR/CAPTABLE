'use client';

import { useState } from 'react';
import { Shareholder } from '@/lib/equity-calculator';
import { formatCurrency, formatPercent } from '@/lib/utils';
import { Users, Plus, Trash2, ArrowLeft, Info } from 'lucide-react';

interface ShareholderFormProps {
  onSubmit: (shareholders: Shareholder[]) => void;
  onBack: () => void;
  suggestedValuation: { low: number; mid: number; high: number } | null;
}

export default function ShareholderForm({
  onSubmit,
  onBack,
  suggestedValuation,
}: ShareholderFormProps) {
  const [shareholders, setShareholders] = useState<Shareholder[]>([
    { id: '1', name: '', shares: 0, type: 'founder' },
  ]);

  const addShareholder = () => {
    setShareholders([
      ...shareholders,
      {
        id: Date.now().toString(),
        name: '',
        shares: 0,
        type: 'founder',
      },
    ]);
  };

  const removeShareholder = (id: string) => {
    if (shareholders.length > 1) {
      setShareholders(shareholders.filter((sh) => sh.id !== id));
    }
  };

  const updateShareholder = (id: string, field: keyof Shareholder, value: any) => {
    setShareholders(
      shareholders.map((sh) => (sh.id === id ? { ...sh, [field]: value } : sh))
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(shareholders);
  };

  const totalShares = shareholders.reduce((sum, sh) => sum + sh.shares, 0);
  const isValid = shareholders.every((sh) => sh.name && sh.shares > 0) && totalShares > 0;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-purple-100 p-3 rounded-lg">
            <Users className="w-6 h-6 text-purple-600" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900">Initial Shareholders</h2>
            <p className="text-gray-600">Define your cap table before funding</p>
          </div>
        </div>

        {/* Suggested Valuation */}
        {suggestedValuation && (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start gap-2">
              <Info className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <h3 className="font-semibold text-blue-900 mb-2">
                  Suggested Valuation Range
                </h3>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-blue-700 font-medium">Conservative</p>
                    <p className="text-blue-900 font-bold">
                      {formatCurrency(suggestedValuation.low)}
                    </p>
                  </div>
                  <div>
                    <p className="text-blue-700 font-medium">Market Average</p>
                    <p className="text-blue-900 font-bold">
                      {formatCurrency(suggestedValuation.mid)}
                    </p>
                  </div>
                  <div>
                    <p className="text-blue-700 font-medium">Optimistic</p>
                    <p className="text-blue-900 font-bold">
                      {formatCurrency(suggestedValuation.high)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Shareholders List */}
          <div className="space-y-4">
            {shareholders.map((shareholder, index) => (
              <div
                key={shareholder.id}
                className="p-4 border border-gray-200 rounded-lg hover:border-purple-300 transition-colors"
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      value={shareholder.name}
                      onChange={(e) =>
                        updateShareholder(shareholder.id, 'name', e.target.value)
                      }
                      placeholder="John Doe"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Shares
                    </label>
                    <input
                      type="number"
                      value={shareholder.shares || ''}
                      onChange={(e) =>
                        updateShareholder(
                          shareholder.id,
                          'shares',
                          parseFloat(e.target.value) || 0
                        )
                      }
                      placeholder="1000000"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Type
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={shareholder.type}
                        onChange={(e) =>
                          updateShareholder(
                            shareholder.id,
                            'type',
                            e.target.value as Shareholder['type']
                          )
                        }
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      >
                        <option value="founder">Founder</option>
                        <option value="investor">Investor</option>
                        <option value="employee">Employee</option>
                        <option value="advisor">Advisor</option>
                      </select>
                      {shareholders.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeShareholder(shareholder.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
                {totalShares > 0 && (
                  <p className="mt-2 text-sm text-gray-600">
                    Ownership: {formatPercent((shareholder.shares / totalShares) * 100)}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Add Shareholder Button */}
          <button
            type="button"
            onClick={addShareholder}
            className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-purple-400 hover:text-purple-600 transition-colors flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add Shareholder
          </button>

          {/* Total Shares */}
          {totalShares > 0 && (
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-700">Total Shares:</span>
                <span className="text-2xl font-bold text-gray-900">
                  {totalShares.toLocaleString()}
                </span>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              type="button"
              onClick={onBack}
              className="flex-1 py-4 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-5 h-5" />
              Back
            </button>
            <button
              type="submit"
              disabled={!isValid}
              className="flex-1 py-4 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Continue to Funding Rounds
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
