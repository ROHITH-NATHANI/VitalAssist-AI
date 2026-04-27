import React from 'react';
import { AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const MedicalDisclaimer: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6 rounded-r-lg shadow-sm"
      id="medical-disclaimer"
    >
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <AlertCircle className="h-5 w-5 text-blue-500" />
        </div>
        <div className="ml-3">
          <p className="text-sm text-blue-700 font-medium">
            Medical Disclaimer
          </p>
          <p className="mt-1 text-xs text-blue-600 leading-relaxed">
            VitalAssist AI provides health information for educational purposes only. It is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition. 
            <span className="block mt-1 font-bold">If you are experiencing a medical emergency, call emergency services immediately.</span>
          </p>
        </div>
      </div>
    </motion.div>
  );
};
