'use client';

import { motion } from 'framer-motion';
import { Ghost, Shield, Mail } from 'lucide-react';

interface EmailCardProps {
  challenge: {
    id: string;
    email_subject: string;
    email_body: string;
    sender_email: string;
    sender_name: string;
  };
  onAnswer: (guess: boolean) => void;
}

export default function EmailCard({ challenge, onAnswer }: EmailCardProps) {
  return (
    <div className="ghost-card">
      {/* Email Header */}
      <div className="mb-6 pb-4 border-b border-gray-700">
        <div className="flex items-center gap-3 mb-2">
          <Mail className="w-5 h-5 text-orange-400" />
          <div>
            <p className="text-sm text-gray-400">From:</p>
            <p className="text-white font-medium">
              {challenge.sender_name || 'Unknown'} &lt;{challenge.sender_email}&gt;
            </p>
          </div>
        </div>
        <div className="mt-3">
          <p className="text-sm text-gray-400 mb-1">Subject:</p>
          <h2 className="text-2xl text-white font-bold">{challenge.email_subject}</h2>
        </div>
      </div>

      {/* Email Body */}
      <div className="bg-gray-800 p-6 rounded-lg mb-6 min-h-[150px]">
        <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">
          {challenge.email_body}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onAnswer(true)}
          className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-lg shadow-red-900/50"
        >
          <Ghost className="w-6 h-6" />
          <span className="text-lg">PHISHING!</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onAnswer(false)}
          className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-lg shadow-green-900/50"
        >
          <Shield className="w-6 h-6" />
          <span className="text-lg">SAFE</span>
        </motion.button>
      </div>

      {/* Helper Tip */}
      <div className="mt-4 p-3 bg-purple-900/30 rounded-lg border border-purple-500/30">
        <p className="text-sm text-gray-300">
          💡 <strong>Tip:</strong> Look for suspicious sender addresses, urgent language, unexpected attachments, or requests for personal information.
        </p>
      </div>
    </div>
  );
}
