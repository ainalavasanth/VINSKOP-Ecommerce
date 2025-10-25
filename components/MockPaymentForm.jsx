import React from 'react';
import { Lock, CreditCard } from 'lucide-react';

const MockPaymentForm = () => {
  return (
    <div className="space-y-4">
        <p className="text-sm text-gray-600 flex items-center">
            <Lock className="w-4 h-4 mr-2 text-green-500" />
            Your payment information is processed securely. We do not store card details.
        </p>
        <div className="space-y-3 p-4 border rounded-lg bg-gray-50">
            {/* Mock Card Number */}
            <div className="flex items-center justify-between p-3 bg-white border rounded-md">
                <span className="text-gray-500">Card Number</span>
                <CreditCard className="w-5 h-5 text-gray-400" />
            </div>
            
            <div className="grid grid-cols-2 gap-3">
                {/* Mock Expiry Date */}
                <div className="p-3 bg-white border rounded-md">
                    <span className="text-gray-500">MM / YY</span>
                </div>
                {/* Mock CVC */}
                <div className="p-3 bg-white border rounded-md">
                    <span className="text-gray-500">CVC</span>
                </div>
            </div>
        </div>
        <p className="text-xs text-center text-gray-400">
            This is a simulated payment form. No real card details are required.
        </p>
    </div>
  );
};

export default MockPaymentForm;
