import React, { useState } from 'react';

const WelcomePage = ({ onStart }) => {
  const [formData, setFormData] = useState({
    occupation: '',
    ageGroup: '',
    financialGoal: ''
  });

  const occupationOptions = [
    'Student',
    'Professional',
    'Informal Worker',
    'Retired'
  ];

  const ageGroupOptions = [
    '18-25',
    '26-35',
    '36-50',
    '50+'
  ];

  const financialGoals = [
    { 
      id: 'save', 
      label: 'Save Money', 
      icon: '💰',
      description: 'Build your savings and emergency fund'
    },
    { 
      id: 'debt', 
      label: 'Reduce Debt', 
      icon: '📉',
      description: 'Manage and eliminate your debts'
    },
    { 
      id: 'invest', 
      label: 'Investment Basics', 
      icon: '📈',
      description: 'Learn to grow your money wisely'
    }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const isFormComplete = formData.occupation && formData.financialGoal;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormComplete && onStart) {
      onStart(formData);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-slate-50 to-white relative overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-emerald-100/30 to-blue-100/20 rounded-full blur-3xl -translate-x-48 -translate-y-48"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-blue-100/25 to-emerald-100/20 rounded-full blur-3xl translate-x-40 translate-y-40"></div>
      
      {/* Geometric Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-32 h-32 border-2 border-emerald-200 rounded-lg rotate-45"></div>
        <div className="absolute top-40 right-32 w-24 h-24 border-2 border-blue-200 rounded-full"></div>
        <div className="absolute bottom-32 left-1/4 w-20 h-20 border-2 border-slate-200 rounded-lg rotate-12"></div>
      </div>

      {/* Main Content */}
      <div className="min-h-screen flex items-center justify-center p-4 relative z-10">
        {/* Glassmorphism Card */}
        <div className="w-full max-w-lg mx-auto">
          <div className="backdrop-blur-lg bg-white/95 border border-white/20 rounded-2xl shadow-2xl shadow-slate-500/10 p-8 relative">
            
            {/* Header Section */}
            <div className="text-center mb-8">
              {/* Logo */}
              <div className="w-16 h-16 mx-auto mb-4 bg-emerald-600 rounded-full flex items-center justify-center shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              
              {/* Title */}
              <h1 className="text-3xl font-bold text-blue-900 mb-2">MoneyMitra</h1>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Your Personal AI Financial Guide.<br />
                <span className="font-medium">Simplified.</span>
              </p>
              
              {/* Features List */}
              <div className="flex flex-col gap-4 mb-6">
                <div className="flex items-center justify-center space-x-3 text-slate-600">
                  <span className="text-lg">🤖</span>
                  <span className="text-base font-medium">AI-Powered Financial Guidance</span>
                </div>
                <div className="flex items-center justify-center space-x-3 text-slate-600">
                  <span className="text-lg">🔒</span>
                  <span className="text-base font-medium">Secure & Private</span>
                </div>
                <div className="flex items-center justify-center space-x-3 text-slate-600">
                  <span className="text-lg">📚</span>
                  <span className="text-base font-medium">Educational Focus</span>
                </div>
              </div>
            </div>

            {/* Context Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Occupation Field */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  What describes you best?
                </label>
                <select
                  value={formData.occupation}
                  onChange={(e) => handleInputChange('occupation', e.target.value)}
                  className="w-full px-3 py-3 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200 text-slate-700 appearance-none cursor-pointer"
                  required
                >
                  <option value="">Select your occupation</option>
                  {occupationOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {/* Age Group Field */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Age Group
                </label>
                <select
                  value={formData.ageGroup}
                  onChange={(e) => handleInputChange('ageGroup', e.target.value)}
                  className="w-full px-3 py-3 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-200 text-slate-700 appearance-none cursor-pointer"
                >
                  <option value="">Select your age group</option>
                  {ageGroupOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {/* Financial Goal Cards */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3">
                  What's your primary financial goal?
                </label>
                <div className="space-y-3">
                  {financialGoals.map((goal) => (
                    <button
                      key={goal.id}
                      type="button"
                      onClick={() => handleInputChange('financialGoal', goal.id)}
                      className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-200 transform hover:shadow-md hover:-translate-y-1 ${
                        formData.financialGoal === goal.id
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-700 shadow-lg'
                          : 'border-gray-300 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <span className="text-2xl">{goal.icon}</span>
                        <div>
                          <div className="font-semibold text-base">{goal.label}</div>
                          <div className={`text-sm mt-1 ${
                            formData.financialGoal === goal.id ? 'text-emerald-600' : 'text-slate-500'
                          }`}>
                            {goal.description}
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Get Started Button */}
              <button
                type="submit"
                disabled={!isFormComplete}
                className={`w-full py-4 px-6 rounded-xl font-semibold text-white transition-all duration-300 transform ${
                  isFormComplete
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 hover:-translate-y-1 hover:shadow-xl shadow-emerald-600/25'
                    : 'bg-gray-300 cursor-not-allowed text-gray-500'
                }`}
              >
                {isFormComplete ? 'Start Your Financial Journey' : 'Start Your Financial Journey'}
              </button>

              {/* Privacy Notice */}
              <div className="text-center pt-2">
                <div className="flex items-center justify-center space-x-2 text-slate-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-4a2 2 0 00-2-2H6a2 2 0 00-2 2v4a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <span className="text-xs">Private & Educational. No data stored permanently.</span>
                </div>
              </div>
              
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;