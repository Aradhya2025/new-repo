'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart3 } from 'lucide-react';

export default function EMICalculator() {
  const [loanAmount, setLoanAmount] = useState(2500000);
  const [interestRate, setInterestRate] = useState(10.5);
  const [loanTenure, setLoanTenure] = useState(20);

  const [monthlyEMI, setMonthlyEMI] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalPayment, setTotalPayment] = useState(0);

  useEffect(() => {
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = loanTenure * 12;

    if (monthlyRate === 0) {
      const emi = loanAmount / numberOfPayments;
      setMonthlyEMI(emi);
      setTotalPayment(loanAmount);
      setTotalInterest(0);
    } else {
      const emi =
        (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
        (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
      const total = emi * numberOfPayments;
      const interest = total - loanAmount;

      setMonthlyEMI(emi);
      setTotalInterest(interest);
      setTotalPayment(total);
    }
  }, [loanAmount, interestRate, loanTenure]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const principalPercentage = (loanAmount / totalPayment) * 100;
  const interestPercentage = (totalInterest / totalPayment) * 100;

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <BarChart3 className="text-blue-600" size={32} />
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              EMI Calculator
            </h2>
          </div>
          <p className="text-xl text-gray-600">
            Calculate your monthly EMI and plan your property investment efficiently
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-xl p-8 lg:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Calculator Form */}
            <div className="space-y-8">
              {/* Loan Amount Slider */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex justify-between items-center mb-3">
                  <label className="text-lg font-semibold text-gray-900">Loan Amount</label>
                  <span className="text-2xl font-bold text-blue-600">
                    ₹ {(loanAmount / 100000).toFixed(1)} L
                  </span>
                </div>
                <input
                  type="range"
                  min="500000"
                  max="10000000"
                  step="100000"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span>₹5 L</span>
                  <span>₹1 Cr</span>
                </div>
              </motion.div>

              {/* Interest Rate Slider */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                <div className="flex justify-between items-center mb-3">
                  <label className="text-lg font-semibold text-gray-900">Interest Rate (%)</label>
                  <span className="text-2xl font-bold text-purple-600">
                    {interestRate.toFixed(1)}%
                  </span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="20"
                  step="0.5"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span>5%</span>
                  <span>20%</span>
                </div>
              </motion.div>

              {/* Loan Tenure Slider */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex justify-between items-center mb-3">
                  <label className="text-lg font-semibold text-gray-900">Loan Tenure (Years)</label>
                  <span className="text-2xl font-bold text-pink-600">
                    {loanTenure} Years
                  </span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="30"
                  step="1"
                  value={loanTenure}
                  onChange={(e) => setLoanTenure(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-pink-600"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span>5 Years</span>
                  <span>30 Years</span>
                </div>
              </motion.div>

              {/* Quick Buttons */}
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="bg-blue-50 rounded-lg p-4"
              >
                <p className="text-sm font-semibold text-gray-700 mb-3">Quick Presets</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { amount: 2500000, label: '₹25L' },
                    { amount: 5000000, label: '₹50L' },
                    { amount: 7500000, label: '₹75L' },
                    { amount: 10000000, label: '₹1Cr' },
                  ].map((preset) => (
                    <button
                      key={preset.amount}
                      onClick={() => setLoanAmount(preset.amount)}
                      className="px-3 py-1 bg-white border border-blue-300 rounded text-sm font-medium text-blue-600 hover:bg-blue-100 transition-colors"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Results */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {/* Monthly EMI Card */}
              <motion.div 
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-xl p-6"
              >
                <p className="text-sm font-medium opacity-90 mb-1">Your Monthly EMI</p>
                <p className="text-4xl font-bold mb-2">
                  {formatCurrency(monthlyEMI)}
                </p>
                <p className="text-sm opacity-75">
                  Payable for {loanTenure * 12} months
                </p>
              </motion.div>

              {/* Payment Breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4"
                >
                  <p className="text-sm text-gray-600 mb-1">Principal Amount</p>
                  <p className="text-2xl font-bold text-purple-600">
                    {formatCurrency(loanAmount)}
                  </p>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl p-4"
                >
                  <p className="text-sm text-gray-600 mb-1">Total Interest</p>
                  <p className="text-2xl font-bold text-pink-600">
                    {formatCurrency(totalInterest)}
                  </p>
                </motion.div>
              </div>

              {/* Total Payment */}
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border-2 border-green-300"
              >
                <p className="text-sm text-gray-600 mb-1">Total Amount to Pay</p>
                <p className="text-3xl font-bold text-green-600">
                  {formatCurrency(totalPayment)}
                </p>
              </motion.div>

              {/* Pie Chart Representation */}
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <p className="text-sm font-semibold text-gray-700 mb-3">Payment Breakdown</p>
                <div className="flex items-center gap-4">
                  <svg width="120" height="120" viewBox="0 0 120 120">
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      fill="none"
                      stroke="#a855f7"
                      strokeWidth="40"
                      strokeDasharray={`${(principalPercentage * 3.14) / 100} 314`}
                      transform="rotate(-90 60 60)"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      fill="none"
                      stroke="#f87171"
                      strokeWidth="40"
                      strokeDasharray={`${(interestPercentage * 3.14) / 100} 314`}
                      strokeDashoffset={`${-((principalPercentage * 3.14) / 100)}`}
                      transform="rotate(-90 60 60)"
                    />
                    <text x="60" y="70" textAnchor="middle" className="text-xs font-bold fill-gray-700">
                      {principalPercentage.toFixed(0)}%
                    </text>
                  </svg>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-purple-600 rounded"></div>
                      <span className="text-sm text-gray-700">Principal: {principalPercentage.toFixed(1)}%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-red-400 rounded"></div>
                      <span className="text-sm text-gray-700">Interest: {interestPercentage.toFixed(1)}%</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
