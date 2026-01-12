'use client';

import { useState } from 'react';
import { FundingRound, Shareholder } from '@/lib/equity-calculator';
import { formatCurrency } from '@/lib/utils';
import { TrendingUp, Plus, Trash2, ArrowLeft } from 'lucide-react';

interface FundingRoundFormProps {
  onSubmit: (rounds: FundingRound[]) => void;
  onBack: () => void;
  currentShareholders: Shareholder[];
}

export default function FundingRoundForm({
  onSubmit,
  onBack,
  currentShareholders,
}: FundingRoundFormProps) {
  const [rounds, setRounds] = useState<FundingRound[]>([
    {
      id: '1',
      name: 'Seed Round',
      investmentAmount: 0,
      preMoneyValuation: 0,
    },
  ]);

  const addRound = () => {
    const roundNumber = rounds.length + 1;
    const roundNames = ['Seed Round', 'Series A', 'Series B', 'Series C', 'Series D'];
    setRounds([
      ...rounds,
      {
        id: Date.now().toString(),
        name: roundNames[roundNumber - 1] || `Round ${roundNumber}`,
        investmentAmount: 0,
        preMoneyValuation: 0,
      },
    ]);
  };

  const removeRound = (id: string) => {
    if (rounds.length > 1) {
      setRounds(rounds.filter((r) => r.id !== id));
    }
  };

  const updateRound = (id: string, field: keyof FundingRound, value: any) => {
    setRounds(rounds.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(rounds);
  };

  const isValid = rounds.every(
    (r) => r.name && r.investmentAmount > 0 && r.preMoneyValuation > 0
  );

  const totalShares = currentShareholders.reduce((sum, sh) => sum + sh.shares, 0);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-green-100 p-3 rounded-lg">
            <TrendingUp className="w-6 h-6 text-green-600" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900">Funding Rounds</h2>
            <p className="text-gray-600">Model your fundraising scenarios</p>
          </div>
        </div>

        {/* Current Cap Table Summary */}
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <h3 className="font-semibold text-gray-700 mb-2">Current Cap Table</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-600">Total Shareholders</p>
              <p className="text-xl font-bold text-gray-900">
                {currentShareholders.length}
              </p>
            </div>
            <div>
              <p className="text-gray-600">Total Shares</p>
              <p className="text-xl font-bold text-gray-900">
                {totalShares.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Funding Rounds List */}
          <div className="space-y-4">
            {rounds.map((round, index) => (
              <div
                key={round.id}
                className="p-4 border border-gray-200 rounded-lg hover:border-green-300 transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">Round {index + 1}</h3>
                  {rounds.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeRound(round.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Round Name
                    </label>
                    <input
                      type="text"
                      value={round.name}
                      onChange={(e) => updateRound(round.id, 'name', e.target.value)}
                      placeholder="Seed Round"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Investment Amount
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                        $
                      </span>
                      <input
                        type="number"
                        value={round.investmentAmount || ''}
                        onChange={(e) =>
                          updateRound(
                            round.id,
                            'investmentAmount',
                            parseFloat(e.target.value) || 0
                          )
                        }
                        placeholder="500000"
                        className="w-full pl-7 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Pre-Money Valuation
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                        $
                      </span>
                      <input
                        type="number"
                        value={round.preMoneyValuation || ''}
                        onChange={(e) =>
                          updateRound(
                            round.id,
                            'preMoneyValuation',
                            parseFloat(e.target.value) || 0
                          )
                        }
                        placeholder="4000000"
                        className="w-full pl-7 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Round Summary */}
                {round.investmentAmount > 0 && round.preMoneyValuation > 0 && (
                  <div className="mt-4 p-3 bg-green-50 rounded-lg">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-green-700">Post-Money Valuation</p>
                        <p className="font-bold text-green-900">
                          {formatCurrency(
                            round.preMoneyValuation + round.investmentAmount
                          )}
                        </p>
                      </div>
                      <div>
                        <p className="text-green-700">Investor Ownership</p>
                        <p className="font-bold text-green-900">
                          {(
                            (round.investmentAmount /
                              (round.preMoneyValuation + round.investmentAmount)) *
                            100
                          ).toFixed(2)}
                          %
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Add Round Button */}
          <button
            type="button"
            onClick={addRound}
            className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-green-400 hover:text-green-600 transition-colors flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add Another Round
          </button>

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
              className="flex-1 py-4 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Calculate Results
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
