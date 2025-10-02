// components/AlertNotification.jsx
import React, { useEffect } from "react";
import { CheckCircle, X } from "lucide-react";

const AlertNotification = ({ showAlert, alertMessage, onClose }) => {
  // Auto close after 3 seconds
  useEffect(() => {
    if (showAlert) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showAlert, onClose]);

  if (!showAlert) return null;

  return (
    <>
      {/* Backdrop for mobile */}
      <div className="fixed inset-0 z-40 pointer-events-none" />

      {/* Alert */}
      <div className="fixed top-20 right-4 z-50 animate-slide-in max-w-md">
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-4 rounded-xl shadow-2xl border border-green-400/20 backdrop-blur-sm">
          <div className="flex items-center space-x-3">
            {/* Icon */}
            <div className="bg-white/20 rounded-full p-1 flex-shrink-0">
              <CheckCircle className="w-5 h-5" />
            </div>

            {/* Message */}
            <div className="flex-1 pr-2">
              <p className="font-medium text-white leading-relaxed">
                {alertMessage}
              </p>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white transition-colors p-1 hover:bg-white/10 rounded-full flex-shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Progress Bar */}
          <div className="mt-3 h-1 bg-white/20 rounded-full overflow-hidden">
            <div className="h-full bg-white/40 rounded-full animate-progress-bar" />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-in {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        @keyframes progress-bar {
          from {
            width: 100%;
          }
          to {
            width: 0%;
          }
        }

        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }

        .animate-progress-bar {
          animation: progress-bar 3s linear;
        }
      `}</style>
    </>
  );
};

export default AlertNotification;
