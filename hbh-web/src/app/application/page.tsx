"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function FullApplicationPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // Get previous data from results page
  const estLoan = Number(searchParams.get('estLoan')) || 0;
  const fhaLimit = Number(searchParams.get('fhaLimit')) || 0;
  const dti = Number(searchParams.get('dti')) || 0;

  // Stage management - Start at Stage 2 (index 0 in our shortened array)
  const [currentStage, setCurrentStage] = useState(0);
  
  // Form data for Stage 2 and Stage 3 only
  const [formData, setFormData] = useState({
    // Stage 2 - Value Building
    timeline: "",
    units: "",
    employment_income: [] as string[],
    employment_income_other: "",
    debts_breakdown: {} as Record<string, string>,
    current_rent: "",
    savings: "",
    
    // Stage 3 - Contact Gate
    email: "",
    phone: "",
    dob: "",
    ssn: "",
    consents: [] as string[]
  });

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStage = () => {
    if (currentStage < stages.length - 1) {
      setCurrentStage(currentStage + 1);
    }
  };

  const prevStage = () => {
    if (currentStage > 0) {
      setCurrentStage(currentStage - 1);
    }
  };

  // Stage definitions based on HBH_DQF_v10_complete.json - Starting from Stage 2
  const stages = [
    {
      title: "Tell us more about your situation",
      questions: [
        {
          id: "timeline",
          type: "single_select",
          label: "When do you plan to buy your home?",
          options: [
            { value: "0-3months", label: "0-3 months" },
            { value: "3-6months", label: "3-6 months" },
            { value: "6-12months", label: "6-12 months" },
            { value: "12+months", label: "More than 12 months" },
            { value: "just-exploring", label: "Just exploring" }
          ]
        },
        {
          id: "units",
          type: "single_select",
          label: "How many units will your home have?",
          options: [
            { value: "1", label: "Single family home (1 unit)" },
            { value: "2", label: "Duplex (2 units)" },
            { value: "3", label: "Triplex (3 units)" },
            { value: "4", label: "Fourplex (4 units)" }
          ]
        },
        {
          id: "employment_income",
          type: "multi_select",
          label: "What types of income do you have?",
          options: [
            { value: "w2", label: "Wage or Salary (W-2 Employment)" },
            { value: "self-employed", label: "Self-Employed" },
            { value: "1099", label: "Independent Contractor (1099)" },
            { value: "investment", label: "Investment Income (Dividends, Crypto Staking, etc.)" },
            { value: "retirement", label: "Social Security Income, Pension, Retirement Benefits" },
            { value: "disability", label: "Disability, Injury, or Military Benefits" },
            { value: "other", label: "Other (Please Explain)" }
          ]
        },
        {
          id: "current_rent",
          type: "currency",
          label: "What is your current monthly rent?",
          placeholder: "1,500"
        },
        {
          id: "savings",
          type: "single_select",
          label: "How much do you have saved for closing costs? (It's okay if you don't)",
          options: [
            { value: "0-1000", label: "$0-1,000" },
            { value: "1000-5000", label: "$1,000-5,000" },
            { value: "5000-10000", label: "$5,000-10,000" },
            { value: "10000+", label: "$10,000+" }
          ]
        }
      ]
    },
    {
      title: "Contact information",
      questions: [
        {
          id: "email",
          type: "email",
          label: "Email",
          placeholder: "your.email@example.com"
        },
        {
          id: "phone",
          type: "phone",
          label: "Mobile (optional)",
          placeholder: "(555) 123-4567",
          optional: true
        },
        {
          id: "dob",
          type: "date",
          label: "Date of birth"
        },
        {
          id: "ssn",
          type: "ssn",
          label: "Social Security Number",
          placeholder: "123-45-6789"
        },
        {
          id: "consents",
          type: "checkbox_group",
          label: "Permissions",
          options: [
            { value: "terms", label: "I agree to the terms of service" }
          ]
        }
      ]
    }
  ];

  const currentStageData = stages[currentStage];
  const progress = ((currentStage + 1) / stages.length) * 100;

  const renderQuestion = (question: any) => {
    const value = formData[question.id as keyof typeof formData];

    switch (question.type) {
      case "text":
        return (
          <input
            className="input"
            type="text"
            value={value as string}
            onChange={(e) => updateFormData(question.id, e.target.value)}
            placeholder={question.placeholder}
          />
        );

      case "currency":
        return (
          <input
            className="input"
            type="text"
            value={value as string}
            onChange={(e) => updateFormData(question.id, e.target.value)}
            placeholder={question.placeholder}
            inputMode="numeric"
          />
        );

      case "email":
        return (
          <input
            className="input"
            type="email"
            value={value as string}
            onChange={(e) => updateFormData(question.id, e.target.value)}
            placeholder={question.placeholder}
          />
        );

      case "phone":
        return (
          <input
            className="input"
            type="tel"
            value={value as string}
            onChange={(e) => updateFormData(question.id, e.target.value)}
            placeholder={question.placeholder}
          />
        );

      case "date":
        return (
          <input
            className="input"
            type="date"
            value={value as string}
            onChange={(e) => updateFormData(question.id, e.target.value)}
          />
        );

      case "ssn":
        return (
          <input
            className="input"
            type="text"
            value={value as string}
            onChange={(e) => {
              // Format SSN as user types (123-45-6789)
              let formatted = e.target.value.replace(/\D/g, ''); // Remove non-digits
              if (formatted.length >= 6) {
                formatted = formatted.substring(0,3) + '-' + formatted.substring(3,5) + '-' + formatted.substring(5,9);
              } else if (formatted.length >= 4) {
                formatted = formatted.substring(0,3) + '-' + formatted.substring(3);
              }
              updateFormData(question.id, formatted);
            }}
            placeholder={question.placeholder}
            maxLength={11}
          />
        );

      case "boolean":
      case "single_select":
        return (
          <select
            className="input"
            value={value as string}
            onChange={(e) => updateFormData(question.id, e.target.value)}
          >
            <option value="">Select an option...</option>
            {question.options?.map((option: any) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );

      case "multi_select":
        return (
          <div className="space-y-6">
            {question.options?.map((option: any) => (
              <label key={option.value} className="flex items-center gap-4 py-2">
                <input
                  type="checkbox"
                  checked={(value as string[]).includes(option.value)}
                  onChange={(e) => {
                    const currentValues = value as string[];
                    if (e.target.checked) {
                      updateFormData(question.id, [...currentValues, option.value]);
                    } else {
                      updateFormData(question.id, currentValues.filter(v => v !== option.value));
                      // Clear the "other" explanation if "other" is unchecked
                      if (option.value === "other") {
                        updateFormData("employment_income_other", "");
                      }
                    }
                  }}
                />
                <span>{option.label}</span>
              </label>
            ))}
            
            {/* Show explanation field if "other" is selected */}
            {question.id === "employment_income" && (value as string[]).includes("other") && (
              <div className="mt-3 ml-6">
                <label className="label">Please explain:</label>
                <input
                  className="input"
                  type="text"
                  value={formData.employment_income_other}
                  onChange={(e) => updateFormData("employment_income_other", e.target.value)}
                  placeholder="Describe your other income source..."
                />
              </div>
            )}
          </div>
        );

      case "checkbox_group":
        return (
          <div className="space-y-2">
            {question.options?.map((option: any) => (
              <label key={option.value} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={(value as string[]).includes(option.value)}
                  onChange={(e) => {
                    const currentValues = value as string[];
                    if (e.target.checked) {
                      updateFormData(question.id, [...currentValues, option.value]);
                    } else {
                      updateFormData(question.id, currentValues.filter(v => v !== option.value));
                    }
                  }}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  const canProceed = () => {
    const currentQuestions = currentStageData.questions;
    return currentQuestions.every(question => {
      const value = formData[question.id as keyof typeof formData];
      
      // Skip validation for optional fields
      if (question.optional) {
        return true;
      }
      
      if (question.type === "multi_select" || question.type === "checkbox_group") {
        const isValid = Array.isArray(value) && value.length > 0;
        
        // Special validation for employment_income with "other" option
        if (question.id === "employment_income" && isValid) {
          const selectedValues = value as string[];
          if (selectedValues.includes("other")) {
            // If "other" is selected, the explanation field must be filled
            return formData.employment_income_other && formData.employment_income_other.trim() !== "";
          }
        }
        
        return isValid;
      }
      return value && value !== "";
    });
  };

  const handleSubmit = async () => {
    // Here you would submit the full application data
    console.log("Full application data:", formData);
    // For now, just show a success message
    alert("Application submitted successfully! A loan officer will contact you soon.");
  };

  return (
    <div className="w-full overflow-x-hidden" style={{backgroundColor: 'var(--bg)', maxWidth: '100vw', width: '100%', position: 'relative', minHeight: '100vh'}}>
      <main className="w-full max-w-2xl mx-auto px-4 py-8 flex flex-col items-center" style={{maxWidth: 'min(640px, calc(100vw - 32px))', width: '100%'}}>
        {/* Progress bar */}
        <div className="mb-8 w-full">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="h-2 rounded-full transition-all duration-300" 
              style={{backgroundColor: 'var(--primary)', width: `${progress}%`}}
            ></div>
          </div>
          <p className="text-sm mt-2 text-center" style={{color: 'var(--txt-muted)'}}>
            Step {currentStage + 1} of {stages.length}
          </p>
        </div>

        <div className="card w-full">
        <h1 className="text-2xl font-bold mb-6" style={{color: 'var(--txt)'}}>
          {currentStageData.title}
        </h1>

        <div className="space-y-6">
          {currentStageData.questions.map((question) => (
            <div key={question.id}>
              <label className="label">{question.label}</label>
              {renderQuestion(question)}
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center mt-8 gap-2 w-full flex-wrap sm:flex-nowrap sm:gap-4">
          <button
            className="btn flex-shrink-0"
            onClick={prevStage}
            disabled={currentStage === 0}
            style={currentStage === 0 ? {opacity: 0.5, cursor: 'not-allowed'} : {}}
          >
            ← Previous
          </button>

          {currentStage < stages.length - 1 ? (
            <button
              className="btn-primary flex-shrink-0"
              onClick={nextStage}
              disabled={!canProceed()}
              style={!canProceed() ? {backgroundColor: 'var(--txt-muted)', cursor: 'not-allowed'} : {}}
            >
              Next →
            </button>
          ) : (
            <button
              className="btn-primary flex-shrink-0"
              onClick={handleSubmit}
              disabled={!canProceed()}
              style={!canProceed() ? {backgroundColor: 'var(--txt-muted)', cursor: 'not-allowed'} : {}}
            >
              Submit Application
            </button>
          )}
        </div>
        </div>
      </main>
    </div>
  );
}
