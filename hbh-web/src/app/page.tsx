"use client";

import { useState } from "react";
import Link from "next/link";

export default function HomePage() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      console.log("Email submitted:", email);
    }
  };

  return (
    <div 
      className="min-h-screen"
      style={{
        background: 'linear-gradient(135deg, #008CB8 0%, #F67280 100%)',
        backgroundColor: '#FFF3EB',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}
    >
      {/* Header */}
      <header className="px-6 py-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div 
              className="w-12 h-12 rounded-2xl flex items-center justify-center border"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(10px)',
                borderColor: 'rgba(255, 255, 255, 0.2)'
              }}
            >
              <span className="text-2xl">🏠</span>
            </div>
            <span className="text-3xl font-bold text-white">
              HomeBuyer Help
            </span>
          </div>
          <Link 
            href="/quiz" 
            className="text-white/90 hover:text-white font-medium transition-all duration-300 px-6 py-3 rounded-xl border"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              borderColor: 'rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(10px)'
            }}
          >
            Skip to Calculator →
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="px-6 py-20">
        <div className="max-w-5xl mx-auto text-center">
          {/* Main Headline */}
          <h1 
            className="font-black text-white mb-8"
            style={{
              fontSize: 'clamp(3rem, 8vw, 5.5rem)',
              lineHeight: '1.1',
              letterSpacing: '-0.02em'
            }}
          >
            Your Dream Home
            <br />
            Awaits
          </h1>
          
          {/* Subtitle */}
          <p 
            className="text-white/95 font-medium max-w-2xl mx-auto mb-6"
            style={{
              fontSize: 'clamp(1.25rem, 3vw, 1.75rem)',
              lineHeight: '1.4'
            }}
          >
            Being a homeowner is closer than you think.
          </p>
          
          {/* Description */}
          <p 
            className="text-white/80 max-w-3xl mx-auto mb-12"
            style={{
              fontSize: 'clamp(1.125rem, 2.5vw, 1.375rem)',
              lineHeight: '1.6'
            }}
          >
            Discover how to qualify for $0 downpayment mortgage options and turn your home ownership dreams into reality with our simplified app and personalized support.
          </p>

          {/* Email Signup */}
          <div className="max-w-md mx-auto mb-20">
            {!isSubmitted ? (
              <div 
                className="p-8 rounded-2xl border"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(20px)',
                  borderColor: 'rgba(255, 255, 255, 0.2)'
                }}
              >
                <form onSubmit={handleSubmit} className="space-y-6">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-6 py-4 rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition-all duration-300"
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      color: '#1f2937',
                      fontSize: '1.125rem',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <button
                    type="submit"
                    className="w-full font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105"
                    style={{
                      background: 'linear-gradient(135deg, #008CB8 0%, #006770 100%)',
                      color: 'white',
                      fontSize: '1.125rem',
                      boxShadow: '0 10px 25px -5px rgba(0, 140, 184, 0.4)'
                    }}
                  >
                    Gain Early Access
                  </button>
                </form>
              </div>
            ) : (
              <div 
                className="p-8 text-center rounded-2xl border"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.15)',
                  backdropFilter: 'blur(20px)',
                  borderColor: 'rgba(255, 255, 255, 0.2)'
                }}
              >
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl text-white">✓</span>
                </div>
                <h3 className="text-2xl font-semibold text-white mb-2">
                  You're In!
                </h3>
                <p className="text-lg text-white/90">
                  We'll notify you when early access is available.
                </p>
              </div>
            )}
          </div>

          {/* Features Section */}
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            <div 
              className="p-10 text-center rounded-3xl transition-all duration-500 hover:transform hover:scale-105"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.12)',
                backdropFilter: 'blur(25px)',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)'
              }}
            >
              <div 
                className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-8"
                style={{
                  background: 'linear-gradient(135deg, #008CB8 0%, #006770 100%)',
                  boxShadow: '0 8px 25px rgba(0, 140, 184, 0.3)'
                }}
              >
                <span className="text-3xl">💰</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-6">
                $0 Down Payment
              </h3>
              <p className="text-white/85 leading-relaxed" style={{fontSize: '1.125rem', lineHeight: '1.7'}}>
                Learn about programs that allow you to purchase a home with no money down, making homeownership accessible today.
              </p>
            </div>

            <div 
              className="p-10 text-center rounded-3xl transition-all duration-500 hover:transform hover:scale-105"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.12)',
                backdropFilter: 'blur(25px)',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)'
              }}
            >
              <div 
                className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-8"
                style={{
                  background: 'linear-gradient(135deg, #F67280 0%, #FF7F50 100%)',
                  boxShadow: '0 8px 25px rgba(246, 114, 128, 0.3)'
                }}
              >
                <span className="text-3xl">🎯</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-6">
                Expert Guidance
              </h3>
              <p className="text-white/85 leading-relaxed" style={{fontSize: '1.125rem', lineHeight: '1.7'}}>
                Get personalized advice from mortgage professionals who understand the ins and outs of zero-down programs.
              </p>
            </div>

            <div 
              className="p-10 text-center rounded-3xl transition-all duration-500 hover:transform hover:scale-105"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.12)',
                backdropFilter: 'blur(25px)',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)'
              }}
            >
              <div 
                className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-8"
                style={{
                  background: 'linear-gradient(135deg, #008CB8 0%, #F67280 100%)',
                  boxShadow: '0 8px 25px rgba(0, 140, 184, 0.3)'
                }}
              >
                <span className="text-3xl">✅</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-6">
                Qualification Help
              </h3>
              <p className="text-white/85 leading-relaxed" style={{fontSize: '1.125rem', lineHeight: '1.7'}}>
                Discover if you qualify for special programs and get step-by-step assistance through the application process.
              </p>
            </div>
          </div>

          {/* How It Works Section */}
          <div className="mb-20">
            <h2 
              className="font-bold text-white mb-16 text-center"
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
                letterSpacing: '-0.025em',
                fontWeight: '800',
                lineHeight: '1.2'
              }}
            >
              How It Works
            </h2>
            
            <div className="grid md:grid-cols-3 gap-16">
              <div className="space-y-8 text-center">
                <div 
                  className="w-24 h-24 rounded-2xl flex items-center justify-center mx-auto border"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.15) 100%)',
                    backdropFilter: 'blur(20px)',
                    borderColor: 'rgba(255, 255, 255, 0.3)'
                  }}
                >
                  <span className="text-3xl font-black text-white">1</span>
                </div>
                <h3 className="text-2xl font-bold text-white">
                  Sign Up
                </h3>
                <p className="text-white/85 max-w-xs mx-auto" style={{fontSize: '1.125rem', lineHeight: '1.6'}}>
                  Join our platform and complete your profile to get started on your homeownership journey.
                </p>
              </div>
              
              <div className="space-y-8 text-center">
                <div 
                  className="w-24 h-24 rounded-2xl flex items-center justify-center mx-auto border"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.15) 100%)',
                    backdropFilter: 'blur(20px)',
                    borderColor: 'rgba(255, 255, 255, 0.3)'
                  }}
                >
                  <span className="text-3xl font-black text-white">2</span>
                </div>
                <h3 className="text-2xl font-bold text-white">
                  Get Matched
                </h3>
                <p className="text-white/85 max-w-xs mx-auto" style={{fontSize: '1.125rem', lineHeight: '1.6'}}>
                  We'll connect you with the right programs and lenders based on your unique situation.
                </p>
              </div>
              
              <div className="space-y-8 text-center">
                <div 
                  className="w-24 h-24 rounded-2xl flex items-center justify-center mx-auto border"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.15) 100%)',
                    backdropFilter: 'blur(20px)',
                    borderColor: 'rgba(255, 255, 255, 0.3)'
                  }}
                >
                  <span className="text-3xl font-black text-white">3</span>
                </div>
                <h3 className="text-2xl font-bold text-white">
                  Move In
                </h3>
                <p className="text-white/85 max-w-xs mx-auto" style={{fontSize: '1.125rem', lineHeight: '1.6'}}>
                  Complete your application with expert support and get the keys to your new home.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-6 py-16" style={{borderTop: '1px solid rgba(255, 255, 255, 0.1)'}}>
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div 
            className="p-8 rounded-2xl border"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(20px)',
              borderColor: 'rgba(255, 255, 255, 0.1)'
            }}
          >
            <p className="text-white/95 font-medium mb-4" style={{fontSize: '1.25rem'}}>
              Have a question? We're here to help.
            </p>
            <a 
              href="mailto:Support@HomeBuyerHelp.ai" 
              className="inline-flex items-center px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 border"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0.1) 100%)',
                color: 'white',
                borderColor: 'rgba(255, 255, 255, 0.2)',
                fontSize: '1.125rem'
              }}
            >
              Support@HomeBuyerHelp.ai
            </a>
          </div>
          <p className="text-white/60" style={{fontSize: '1rem'}}>
            © 2025 HomeBuyer Help. Making homeownership accessible for everyone.
          </p>
        </div>
      </footer>
    </div>
  );
}