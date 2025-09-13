import React from 'react';
import { GraduationCap, BarChart3, Brain, Users, BookOpen, TrendingUp, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm shadow-sm border-b border-gray-200/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-xl">
                <Brain className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Student Performance Prediction
                </h1>
                <p className="text-sm text-gray-600 hidden sm:block">
                  Empowering Education Through Intelligent Analytics
                </p>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-2 text-sm text-gray-600">
              <BarChart3 className="h-4 w-4" />
              <span>Smart Learning Insights</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="text-center mb-16">
          <div className="mb-8">
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <TrendingUp className="h-4 w-4" />
              <span>AI-Powered Educational Analytics</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Predict. Analyze.{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Excel.
              </span>
            </h2>
            <p className="text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Advanced machine learning algorithms to predict student performance,
              identify at-risk learners, and optimize educational outcomes.
            </p>
          </div>

          {/* Feature Icons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-16">
            {/* Performance Analytics */}
            <div className="group">
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200/50 hover:border-blue-300/50 group-hover:scale-105">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300">
                  <BarChart3 className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Performance Analytics</h3>
                <p className="text-gray-600 text-sm">
                  Comprehensive analysis of student performance patterns and trends
                </p>
              </div>
            </div>

            {/* AI Predictions */}
            <div className="group">
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200/50 hover:border-purple-300/50 group-hover:scale-105">
                <div className="bg-gradient-to-r from-purple-500 to-purple-600 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:from-purple-600 group-hover:to-pink-600 transition-all duration-300">
                  <Brain className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">AI Predictions</h3>
                <p className="text-gray-600 text-sm">
                  Machine learning models for accurate performance forecasting
                </p>
              </div>
            </div>

            {/* Multi-Role Access */}
            <div className="group">
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200/50 hover:border-green-300/50 group-hover:scale-105">
                <div className="bg-gradient-to-r from-green-500 to-green-600 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:from-green-600 group-hover:to-teal-600 transition-all duration-300">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Multi-Role Access</h3>
                <p className="text-gray-600 text-sm">
                  Tailored dashboards for administrators, teachers, and students
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* System Description */}
        <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 sm:p-12 shadow-xl border border-gray-200/50 mb-16">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-6">
              <GraduationCap className="h-12 w-12 text-blue-600 mr-4" />
              <BookOpen className="h-12 w-12 text-purple-600" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
              Revolutionizing Educational Insights
            </h3>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Our Student Performance Prediction System leverages cutting-edge artificial intelligence
              to analyze academic data, identify learning patterns, and provide actionable insights.
              By predicting student outcomes early, educators can implement targeted interventions,
              personalize learning experiences, and ensure every student reaches their full potential.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">95%</div>
                <div className="text-sm text-gray-600">Prediction Accuracy</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-600 mb-2">24/7</div>
                <div className="text-sm text-gray-600">System Availability</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-600 mb-2">Real-time</div>
                <div className="text-sm text-gray-600">Data Analysis</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-600 mb-2">Multi-role</div>
                <div className="text-sm text-gray-600">Access Control</div>
              </div>
            </div>
          </div>
        </div>

        {/* Login Buttons */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-12">
            Choose Your Access Level
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Admin Login */}
            <button
              onClick={() => navigate('/login')}
              className="group relative bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-2 border-transparent hover:border-red-300"
            >
              <div className="absolute inset-0 bg-white/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative">
                <div className="bg-white/20 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h4 className="text-xl font-bold mb-2">Admin Portal</h4>
                <p className="text-red-100 text-sm mb-4">System management and oversight</p>
                <div className="flex items-center justify-center text-sm font-medium">
                  <span>Access Dashboard</span>
                  <ChevronRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>
            </button>

            {/* Teacher Login */}
            <button
              onClick={() => navigate('/login')}
              className="group relative bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-2 border-transparent hover:border-blue-300"
            >
              <div className="absolute inset-0 bg-white/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative">
                <div className="bg-white/20 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-8 w-8 text-white" />
                </div>
                <h4 className="text-xl font-bold mb-2">Teacher Portal</h4>
                <p className="text-blue-100 text-sm mb-4">Student insights and analytics</p>
                <div className="flex items-center justify-center text-sm font-medium">
                  <span>View Analytics</span>
                  <ChevronRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>
            </button>

            {/* Student Login */}
            <button
              onClick={() => navigate('/login')}
              className="group relative bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-2 border-transparent hover:border-green-300 sm:col-span-2 lg:col-span-1"
            >
              <div className="absolute inset-0 bg-white/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative">
                <div className="bg-white/20 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="h-8 w-8 text-white" />
                </div>
                <h4 className="text-xl font-bold mb-2">Student Portal</h4>
                <p className="text-green-100 text-sm mb-4">Track your academic progress</p>
                <div className="flex items-center justify-center text-sm font-medium">
                  <span>View Progress</span>
                  <ChevronRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>
            </button>
          </div>
        </div>
      </main>
      {/* Footer */}
      <footer className="bg-white/60 backdrop-blur-sm border-t border-gray-200/50 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between">
            <div className="flex items-center space-x-3 mb-4 sm:mb-0">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
                <Brain className="h-5 w-5 text-white" />
              </div>
              <div className="text-sm text-gray-600">
                <p className="font-medium">Student Performance Prediction System</p>
                <p>Academic Year 2024-2025</p>
              </div>
            </div>

            <div className="text-center sm:text-right">
              <p className="text-sm text-gray-600 mb-1">
                Developed by <span className="font-medium text-gray-900">EduTech Solutions</span>
              </p>
              <p className="text-xs text-gray-500">
                © 2025 All rights reserved | Version 2.1.0
              </p>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200/50">
            <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500">
              <p>Enhancing education through data-driven insights and predictive analytics</p>
              <div className="flex items-center space-x-4 mt-2 sm:mt-0">
                <span className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                  System Online
                </span>
                <span>Last Updated: Sept 2025</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
