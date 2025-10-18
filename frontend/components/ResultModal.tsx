'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, XCircle, Brain, TrendingUp, AlertTriangle } from 'lucide-react';

interface ResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: {
    correct: boolean;
    points: number;
    explanation: string;
    actualAnswer: boolean;
    indicators?: string[];
    mlProbability?: number;
    mlConfidence?: string;
  };
}

export default function ResultModal({ isOpen, onClose, result }: ResultModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="ghost-card max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  {result.correct ? (
                    <CheckCircle className="w-10 h-10 text-green-400" />
                  ) : (
                    <XCircle className="w-10 h-10 text-red-400" />
                  )}
                  <div>
                    <h2 className="text-3xl font-bold text-white">
                      {result.correct ? '✅ Correct!' : '❌ Incorrect'}
                    </h2>
                    <p className="text-lg text-orange-400 font-semibold">
                      +{result.points} points
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Actual Answer */}
              <div className={`p-4 rounded-lg mb-4 ${
                result.actualAnswer 
                  ? 'bg-red-900/30 border border-red-500/50' 
                  : 'bg-green-900/30 border border-green-500/50'
              }`}>
                <p className="text-sm text-gray-300 mb-1">This email was:</p>
                <p className="text-xl font-bold text-white">
                  {result.actualAnswer ? '🚨 PHISHING' : '✅ SAFE'}
                </p>
              </div>

              {/* ML Analysis (Phase 2 Feature!) */}
              {result.mlProbability !== undefined && (
                <div className="bg-purple-900/30 border border-purple-500/50 rounded-lg p-4 mb-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Brain className="w-5 h-5 text-purple-400" />
                    <h3 className="font-semibold text-white">AI Analysis</h3>
                  </div>

                  {/* ML Confidence Bar */}
                  <div className="mb-3">
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-gray-300">Phishing Probability:</span>
                      <span className="text-sm font-bold text-purple-400">
                        {(result.mlProbability * 100).toFixed(0)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${result.mlProbability * 100}%` }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className={`h-full ${
                          result.mlProbability > 0.7 
                            ? 'bg-red-500' 
                            : result.mlProbability > 0.4 
                            ? 'bg-yellow-500' 
                            : 'bg-green-500'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Confidence Badge */}
                  {result.mlConfidence && (
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-purple-400" />
                      <span className="text-sm text-gray-300">
                        Confidence: <span className="font-semibold text-purple-300">{result.mlConfidence}</span>
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* Indicators */}
              {result.indicators && result.indicators.length > 0 && (
                <div className="bg-orange-900/30 border border-orange-500/50 rounded-lg p-4 mb-4">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertTriangle className="w-5 h-5 text-orange-400" />
                    <h3 className="font-semibold text-white">Detected Indicators</h3>
                  </div>
                  <ul className="space-y-2">
                    {result.indicators.map((indicator, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-start gap-2 text-sm text-gray-300"
                      >
                        <span className="text-orange-400">•</span>
                        <span>{indicator}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Explanation */}
              <div className="bg-gray-800 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-white mb-2">Explanation</h3>
                <p className="text-gray-300 whitespace-pre-line leading-relaxed">
                  {result.explanation}
                </p>
              </div>

              {/* Next Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onClose}
                className="spooky-button w-full"
              >
                Next Challenge 👻
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
