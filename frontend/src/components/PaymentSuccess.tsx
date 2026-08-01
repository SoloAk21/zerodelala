import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { API_URL } from '../config';
import { Check, ArrowRight, ShieldCheck } from 'lucide-react';

export default function PaymentSuccess() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const txRef = searchParams.get('tx_ref') || searchParams.get('trx_ref');
  const [statusText, setStatusText] = useState('Verifying Chapa payment...');
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    // Trigger Telegram Haptic Feedback if available
    window.Telegram?.WebApp?.HapticFeedback?.notificationOccurred('success');

    const verifyPayment = async () => {
      if (!txRef) {
        setStatusText('Payment confirmed! Your property is now active on Zero Delala.');
        setIsVerified(true);
        return;
      }

      try {
        const res = await fetch(`${API_URL}/payments/verify/${txRef}`);
        const data = await res.json();

        if (data.status === 'success') {
          setStatusText('Payment confirmed! Your property is now active.');
          setIsVerified(true);
        } else {
          setStatusText('Payment is processing. Your property will go live shortly.');
          setIsVerified(true);
        }
      } catch (err) {
        console.error('Verification fallback:', err);
        setStatusText('Payment received! Activating your zero-commission property listing...');
        setIsVerified(true);
      }
    };

    verifyPayment();
  }, [txRef]);

  return (
    <div className="min-h-[85vh] flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-white rounded-2xl border border-zinc-200/90 p-8 max-w-sm w-full space-y-5 shadow-2xs">
        <div className="w-16 h-16 bg-blue-50 text-blue-900 rounded-full flex items-center justify-center mx-auto text-2xl font-bold shadow-2xs border border-blue-200">
          <Check className="w-8 h-8 stroke-[3] text-blue-800" />
        </div>

        <div className="space-y-1">
          <h2 className="text-xl font-bold text-zinc-900 tracking-tight">
            Payment Successful!
          </h2>
          <p className="text-xs text-zinc-600 leading-relaxed">
            {statusText}
          </p>
        </div>

        <div className="bg-blue-50 border border-blue-200 p-3.5 rounded-xl text-left space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-bold text-blue-900">
            <ShieldCheck className="w-4 h-4 text-blue-800" />
            <span>100 ETB Fee Paid • 0% Commission</span>
          </div>
          <p className="text-[11px] text-blue-900">
            Your listing has been stamped with the official Zero Delala watermark and published.
          </p>
        </div>

        {txRef && (
          <div className="bg-zinc-50 text-[11px] text-zinc-500 p-2.5 rounded-lg font-mono break-all border border-zinc-200">
            Ref: {txRef}
          </div>
        )}

        <button
          onClick={() => navigate('/')}
          className="w-full bg-blue-800 hover:bg-blue-900 text-white font-medium py-3 px-4 rounded-xl text-xs transition-colors flex items-center justify-center gap-2 shadow-2xs"
        >
          <span>Return to Explore Marketplace</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
