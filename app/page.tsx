'use client';

import { useState } from 'react';
import { Calculator, TrendingUp, Users, DollarSign } from 'lucide-react';
import BusinessForm from '@/components/BusinessForm';
import ShareholderForm from '@/components/ShareholderForm';
import FundingRoundForm from '@/components/FundingRoundForm';
import ResultsDashboard from '@/components/ResultsDashboard';
import {
  Shareholder,
  FundingRound,
  BusinessMetrics,
  calculateDilution,
  getSuggestedValuation,
} from '@/lib/equity-calculator';

export default function Home() {
  const [step, setStep] = useState<'business' | 'shareholders' | 'funding' | 'results'>('business');
  const [businessMetrics, setBusinessMetrics] = useState<BusinessMetrics | null>(null);
  const [shareholders, setShareholders] = useState<Shareholder[]>([]);
  const [fundingRounds, setFundingRounds] = useState<FundingRound[]>([]);

  const handleBusinessSubmit = (metrics: BusinessMetrics) => {
    setBusinessMetrics(metrics);
    setStep('shareholders');
  };

  const handleShareholdersSubmit = (newShareholders: Shareholder[]) => {
    setShareholders(newShareholders);
    setStep('funding');
  };

  const handleFundingSubmit = (rounds: FundingRound[]) => {
    setFundingRounds(rounds);
    setStep('results');
  };

  const handleReset = () => {
    setStep('business');
    setBusinessMetrics(null);
    setShareholders([]);
    setFundingRounds([]);
  };

  const results = businessMetrics && shareholders.length > 0 && fundingRounds.length > 0
    ? calculateDilution(shareholders, fundingRounds)
    : null;

  const suggestedValuation = businessMetrics ? getSuggestedValuation(businessMetrics) : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Calculator className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Equity Calculator</h1>
                <p className="text-sm text-gray-600">Business Valuation & Cap Table Tool</p>
              </div>
            </div>
            {step === 'results' && (
              <button
                onClick={handleReset}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                New Calculation
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Progress Steps */}
      {step !== 'results' && (
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center gap-4 max-w-3xl mx-auto">
            <StepIndicator
              icon={<DollarSign className="w-5 h-5" />}
              label="Business"
              active={step === 'business'}
              completed={businessMetrics !== null}
            />
            <div className="flex-1 h-0.5 bg-gray-200">
              <div
                className={`h-full transition-all ${
                  businessMetrics ? 'bg-blue-600' : 'bg-gray-200'
                }`}
              />
            </div>
            <StepIndicator
              icon={<Users className="w-5 h-5" />}
              label="Shareholders"
              active={step === 'shareholders'}
              completed={shareholders.length > 0}
            />
            <div className="flex-1 h-0.5 bg-gray-200">
              <div
                className={`h-full transition-all ${
                  shareholders.length > 0 ? 'bg-blue-600' : 'bg-gray-200'
                }`}
              />
            </div>
            <StepIndicator
              icon={<TrendingUp className="w-5 h-5" />}
              label="Funding"
              active={step === 'funding'}
              completed={fundingRounds.length > 0}
            />
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {step === 'business' && (
          <BusinessForm onSubmit={handleBusinessSubmit} />
        )}
        {step === 'shareholders' && businessMetrics && (
          <ShareholderForm
            onSubmit={handleShareholdersSubmit}
            onBack={() => setStep('business')}
            suggestedValuation={suggestedValuation}
          />
        )}
        {step === 'funding' && (
          <FundingRoundForm
            onSubmit={handleFundingSubmit}
            onBack={() => setStep('shareholders')}
            currentShareholders={shareholders}
          />
        )}
        {step === 'results' && results && businessMetrics && (
          <ResultsDashboard
            results={results}
            businessMetrics={businessMetrics}
            initialShareholders={shareholders}
            onReset={handleReset}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t bg-white/80 backdrop-blur-sm mt-16">
        <div className="container mx-auto px-4 py-6">
          <p className="text-center text-sm text-gray-600">
            Built for founders and investors to model equity scenarios
          </p>
        </div>
      </footer>
    </div>
  );
}

function StepIndicator({
  icon,
  label,
  active,
  completed,
}: {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  completed: boolean;
}) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
          active
            ? 'bg-blue-600 text-white ring-4 ring-blue-100'
            : completed
            ? 'bg-green-600 text-white'
            : 'bg-gray-200 text-gray-400'
        }`}
      >
        {icon}
      </div>
      <span
        className={`text-sm font-medium ${
          active ? 'text-blue-600' : completed ? 'text-green-600' : 'text-gray-400'
        }`}
      >
        {label}
      </span>
    </div>
  );
}
