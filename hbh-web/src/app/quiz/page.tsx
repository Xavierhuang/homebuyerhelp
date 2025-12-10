"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import limits from "@/data/fha-limits.json";
import stateCountyMap from "@/data/state-county-map.json";
import { indicativeLoanAmount, dtiPct, toNumber } from "@/lib/calc";

export default function QuizPage() {
  const router = useRouter();
  const [state, setState] = useState("");
  const [county, setCounty] = useState("");
  const [monthlyIncome, setMonthlyIncome] = useState("");
  const [monthlyDebt, setMonthlyDebt] = useState("");
  const [creditScore, setCreditScore] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  // Get available counties for selected state
  const availableCounties = state ? (stateCountyMap as any)[state] || [] : [];

  // Handle state change - reset county when state changes
  const handleStateChange = (newState: string) => {
    setState(newState);
    setCounty(""); // Reset county when state changes
  };

  function compute() {
    setMsg(null);
    if (!state || !county || !monthlyIncome || !monthlyDebt || !creditScore) {
      setMsg("Please complete all fields.");
      return;
    }

    const monthlyInc = toNumber(monthlyIncome);
    const annualInc = monthlyInc * 12; // Convert monthly to annual for calculations
    const debt = toNumber(monthlyDebt);
    const fhaKey = `${state.trim()}:${county.trim()}`;
    const fhaLimit = (limits as any)[fhaKey] ?? 0;

    const estLoan = Math.min(indicativeLoanAmount(annualInc, debt), fhaLimit || Number.MAX_SAFE_INTEGER);
    const estMonthly = estLoan * 0.065 / 12; // same crude proxy as server
    const dti = dtiPct(annualInc, debt, estMonthly);

    // Navigate to results page with data
    const params = new URLSearchParams({
      fhaLimit: fhaLimit.toString(),
      estLoan: estLoan.toString(),
      dti: dti.toString(),
      state: state.trim(),
      county: county.trim(),
      monthlyIncome: monthlyIncome,
      monthlyDebt: monthlyDebt,
      creditScore: creditScore
    });

    router.push(`/results?${params.toString()}`);
  }

  return (
    <main className="max-w-2xl mx-auto px-6 py-12">
      <div className="text-center mb-8">
        <div className="hero-icon">
          🏠
        </div>
        <h1 className="text-3xl font-bold mb-4" style={{color: 'var(--txt)'}}>
          Quick Check (≈1 min)
        </h1>
        <p className="text-lg" style={{color: 'var(--txt-light)'}}>
          Answer a few questions to get your personalized estimate
        </p>
      </div>

      <div className="card mb-6">
        <div className="grid gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label">State</label>
              <select 
                className="input" 
                value={state} 
                onChange={e => handleStateChange(e.target.value)}
              >
                <option value="">Select a state...</option>
                {Object.keys(stateCountyMap).sort().map(stateCode => (
                  <option key={stateCode} value={stateCode}>
                    {stateCode}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">County</label>
              <select 
                className="input" 
                value={county} 
                onChange={e => setCounty(e.target.value)}
                disabled={!state}
              >
                <option value="">
                  {state ? "Select a county..." : "Select state first"}
                </option>
                {availableCounties.map((countyName: string) => (
                  <option key={countyName} value={countyName}>
                    {countyName}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="label">Monthly Household Income (USD)</label>
              <input className="input" value={monthlyIncome} onChange={e=>setMonthlyIncome(e.target.value)} inputMode="numeric" placeholder="4,000" />
            </div>
            <div>
              <label className="label">Monthly Debt (USD)</label>
              <input className="input" value={monthlyDebt} onChange={e=>setMonthlyDebt(e.target.value)} inputMode="numeric" placeholder="500" />
            </div>
            <div>
              <label className="label">Credit Score Range</label>
              <select 
                className="input" 
                value={creditScore} 
                onChange={e => setCreditScore(e.target.value)}
              >
                <option value="">Select credit score range...</option>
                <option value="300-579">300-579</option>
                <option value="580-669">580-669</option>
                <option value="670-739">670-739</option>
                <option value="740-799">740-799</option>
                <option value="800+">800+</option>
              </select>
            </div>
          </div>

          <div className="text-center pt-4">
            <button className="btn-primary" onClick={compute}>See My Estimate</button>
          </div>
        </div>
      </div>

      {msg && (
        <div className="mt-6 p-4 rounded-lg text-center" style={{backgroundColor: '#fef2f2', color: '#dc2626'}}>
          <p className="font-medium">{msg}</p>
        </div>
      )}
    </main>
  );
}
