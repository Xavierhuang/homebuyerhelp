"use client";

import { useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";

export default function ResultsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Get data from URL params
  const fhaLimit = Number(searchParams.get('fhaLimit')) || 0;
  const estLoan = Number(searchParams.get('estLoan')) || 0;
  const dti = Number(searchParams.get('dti')) || 0;

  // Redirect if no data
  useEffect(() => {
    if (!estLoan || !dti) {
      router.push('/quiz');
    }
  }, [estLoan, dti, router]);


  if (!estLoan || !dti) {
    return null; // Will redirect
  }

  return (
    <main className="max-w-2xl mx-auto px-6 py-12">
      <div className="text-center mb-8">
        <div className="hero-icon">
          🏠
        </div>
        <h1 className="text-3xl font-bold mb-4" style={{color: 'var(--txt)'}}>
          Your Personalized Estimate
        </h1>
        <p className="text-lg" style={{color: 'var(--txt-light)'}}>
          Based on the information you provided
        </p>
      </div>

      <div className="card mb-6">
        <div className="text-center mb-6">
          <div className="feature-item justify-center">
            <div className="feature-icon">💰</div>
            <div>
              <div className="font-medium text-lg mb-3" style={{color: 'var(--txt)'}}>With $0 down, we estimate you qualify to buy a home up to</div>
              <div className="loan-amount mb-2">
                ${estLoan.toLocaleString()}
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-4 rounded-lg mb-6" style={{backgroundColor: 'var(--accent)'}}>
          <p className="text-sm" style={{color: 'var(--txt-muted)'}}>
            💡 Estimates are conservative and non-binding. Actual eligibility depends on full underwriting and program rules.
          </p>
        </div>

        <div className="text-center">
          <button 
            className="btn-primary"
            onClick={() => {
              const params = new URLSearchParams({
                estLoan: estLoan.toString(),
                fhaLimit: fhaLimit.toString(),
                dti: dti.toString(),
                monthlyIncome: searchParams.get('monthlyIncome') || '',
                monthlyDebt: searchParams.get('monthlyDebt') || '',
                creditScore: searchParams.get('creditScore') || ''
              });
              router.push(`/application?${params.toString()}`);
            }}
          >
            Complete Full Application
          </button>
        </div>
      </div>


    </main>
  );
}
