import { useState } from "react";
import { 
  ChevronRight, 
  ChevronLeft, 
  Shield, 
  Target, 
  Sparkles,
  User,
  Mail,
  Phone,
  CheckCircle2,
  TrendingUp,
  Scale,
  Rocket
} from "lucide-react";
import logo from "@/assets/swiftspend-logo.png";

type RiskLevel = 'conservative' | 'moderate' | 'aggressive' | null;

interface OnboardingFlowProps {
  onComplete: () => void;
}

export const OnboardingFlow = ({ onComplete }: OnboardingFlowProps) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
  });
  const [riskLevel, setRiskLevel] = useState<RiskLevel>(null);
  const totalSteps = 4;

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const canProceed = () => {
    switch (step) {
      case 1: return true;
      case 2: return formData.fullName && formData.email;
      case 3: return riskLevel !== null;
      case 4: return true;
      default: return false;
    }
  };

  const riskOptions = [
    {
      id: 'conservative',
      icon: Shield,
      title: 'Conservative',
      description: 'Lower risk, stable returns. Ideal for beginners.',
      color: 'text-blue-400',
      bgColor: 'bg-blue-400/10',
      borderColor: 'border-blue-400/30',
    },
    {
      id: 'moderate',
      icon: Scale,
      title: 'Moderate',
      description: 'Balanced approach with moderate growth potential.',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      borderColor: 'border-primary/30',
    },
    {
      id: 'aggressive',
      icon: Rocket,
      title: 'Aggressive',
      description: 'Higher risk for maximum growth potential.',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      borderColor: 'border-accent/30',
    },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="p-6 flex items-center justify-between">
        <img src={logo} alt="SwiftSpend AI" className="h-8 md:h-10" />
        <button 
          onClick={onComplete}
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          Skip for now
        </button>
      </header>

      {/* Progress Bar */}
      <div className="px-6 md:px-12 lg:px-24">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-2 mb-2">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <div 
                key={i}
                className={`
                  h-1.5 flex-1 rounded-full transition-all duration-500
                  ${i < step ? 'bg-gradient-to-r from-primary to-accent' : 'bg-secondary'}
                `}
              />
            ))}
          </div>
          <p className="text-muted-foreground text-sm">Step {step} of {totalSteps}</p>
        </div>
      </div>

      {/* Content */}
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-2xl">
          {/* Step 1: Welcome */}
          {step === 1 && (
            <div className="text-center animate-fade-in">
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <Sparkles className="w-10 h-10 text-primary animate-pulse-glow" />
              </div>
              <h1 className="text-3xl md:text-4xl font-display font-bold mb-4">
                Welcome to <span className="text-gradient">SwiftSpend AI</span>
              </h1>
              <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
                Let's set up your autonomous micro-investing engine in just a few steps.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {[
                  { icon: Target, label: 'Personalized Strategy' },
                  { icon: Shield, label: 'Bank-Level Security' },
                  { icon: TrendingUp, label: 'AI-Powered Growth' },
                ].map((item, i) => (
                  <div 
                    key={item.label}
                    className="brand-card p-4 flex items-center gap-3 animate-slide-in-right"
                    style={{ animationDelay: `${i * 100}ms` }}
                  >
                    <item.icon className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Personal Info */}
          {step === 2 && (
            <div className="animate-fade-in">
              <div className="text-center mb-8">
                <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center">
                  <User className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-display font-bold mb-2">
                  Tell us about yourself
                </h2>
                <p className="text-muted-foreground">
                  We'll use this to personalize your experience
                </p>
              </div>

              <div className="space-y-4 max-w-md mx-auto">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="John Doe"
                      className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-secondary border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@example.com"
                      className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-secondary border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Phone Number (optional)</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (555) 000-0000"
                      className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-secondary border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                    />
                  </div>
                </div>

                {/* ID Verification Placeholder */}
                <div className="mt-6 p-4 rounded-xl border border-dashed border-border bg-secondary/30">
                  <div className="flex items-center gap-3">
                    <Shield className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">Identity Verification</p>
                      <p className="text-xs text-muted-foreground">Will be required before first investment</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Risk Tolerance */}
          {step === 3 && (
            <div className="animate-fade-in">
              <div className="text-center mb-8">
                <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Target className="w-8 h-8 text-accent" />
                </div>
                <h2 className="text-2xl md:text-3xl font-display font-bold mb-2">
                  Choose your risk tolerance
                </h2>
                <p className="text-muted-foreground">
                  This helps our AI optimize your investment strategy
                </p>
              </div>

              <div className="space-y-4 max-w-lg mx-auto">
                {riskOptions.map((option, i) => (
                  <button
                    key={option.id}
                    onClick={() => setRiskLevel(option.id as RiskLevel)}
                    className={`
                      w-full p-5 rounded-2xl border-2 text-left transition-all duration-300
                      animate-slide-in-right
                      ${riskLevel === option.id 
                        ? `${option.borderColor} ${option.bgColor}` 
                        : 'border-border hover:border-border/80 bg-secondary/30 hover:bg-secondary/50'
                      }
                    `}
                    style={{ animationDelay: `${i * 100}ms` }}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-xl ${option.bgColor}`}>
                        <option.icon className={`w-6 h-6 ${option.color}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold text-lg">{option.title}</h3>
                          {riskLevel === option.id && (
                            <CheckCircle2 className={`w-5 h-5 ${option.color}`} />
                          )}
                        </div>
                        <p className="text-muted-foreground text-sm mt-1">
                          {option.description}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Confirmation */}
          {step === 4 && (
            <div className="text-center animate-fade-in">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-accent/20 flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10 text-accent" />
              </div>
              <h2 className="text-2xl md:text-3xl font-display font-bold mb-4">
                You're all set!
              </h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
                Your SwiftSpend AI account is ready. Let's start growing your wealth.
              </p>

              <div className="brand-card p-6 max-w-md mx-auto mb-8 text-left">
                <h4 className="font-semibold mb-4">Your Configuration</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Name</span>
                    <span className="font-medium">{formData.fullName || 'Not provided'}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Email</span>
                    <span className="font-medium">{formData.email || 'Not provided'}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Risk Profile</span>
                    <span className="font-medium text-accent capitalize">{riskLevel || 'Not selected'}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">AI Strategy</span>
                    <span className="font-medium text-primary">Enabled</span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                <span className="font-semibold text-primary">Disclaimer:</span> For informational purposes only. Not financial, legal, or medical advice.
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Footer Navigation */}
      <footer className="p-6 md:px-12 lg:px-24">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <button
            onClick={handleBack}
            disabled={step === 1}
            className={`
              flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all
              ${step === 1 
                ? 'opacity-0 pointer-events-none' 
                : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
              }
            `}
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </button>

          <button
            onClick={handleNext}
            disabled={!canProceed()}
            className={`
              btn-brand flex items-center gap-2 px-8
              ${!canProceed() ? 'opacity-50 cursor-not-allowed' : ''}
            `}
          >
            {step === totalSteps ? 'Get Started' : 'Continue'}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </footer>
    </div>
  );
};
