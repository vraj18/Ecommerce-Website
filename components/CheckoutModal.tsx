import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, CreditCard, Truck, MapPin } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  total: number;
  onComplete: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, total, onComplete }) => {
  const [step, setStep] = useState<'shipping' | 'payment' | 'success'>('shipping');
  const [isLoading, setIsLoading] = useState(false);

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setStep('success');
      setTimeout(() => {
        onComplete();
        setStep('shipping'); // Reset for next time
      }, 3000);
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[60]"
          />
          
          <div className="fixed inset-0 flex items-center justify-center z-[70] pointer-events-none p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-[#111] border border-white/10 rounded-2xl w-full max-w-lg overflow-hidden pointer-events-auto shadow-2xl relative"
            >
              <div className="p-6 border-b border-white/10 flex justify-between items-center">
                <h2 className="text-xl font-bold">Secure Checkout</h2>
                {step !== 'success' && (
                   <button onClick={onClose} className="text-gray-500 hover:text-white">
                     <X size={20} />
                   </button>
                )}
              </div>

              <div className="p-8">
                {step === 'shipping' && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                    <div className="flex items-center gap-3 mb-6 text-accent">
                        <MapPin size={20} />
                        <h3 className="font-semibold text-white">Shipping Information</h3>
                    </div>
                    <form onSubmit={(e) => { e.preventDefault(); setStep('payment'); }} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                             <div className="space-y-1">
                                <label className="text-xs text-gray-500 uppercase">First Name</label>
                                <input required type="text" className="w-full bg-black/50 border border-white/10 rounded p-2 text-sm focus:border-white/50 outline-none" placeholder="John" />
                             </div>
                             <div className="space-y-1">
                                <label className="text-xs text-gray-500 uppercase">Last Name</label>
                                <input required type="text" className="w-full bg-black/50 border border-white/10 rounded p-2 text-sm focus:border-white/50 outline-none" placeholder="Doe" />
                             </div>
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs text-gray-500 uppercase">Company (Optional)</label>
                            <input type="text" className="w-full bg-black/50 border border-white/10 rounded p-2 text-sm focus:border-white/50 outline-none" placeholder="Business Name" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs text-gray-500 uppercase">Address</label>
                            <input required type="text" className="w-full bg-black/50 border border-white/10 rounded p-2 text-sm focus:border-white/50 outline-none" placeholder="123 Textile Lane" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs text-gray-500 uppercase">City</label>
                                <input required type="text" className="w-full bg-black/50 border border-white/10 rounded p-2 text-sm focus:border-white/50 outline-none" placeholder="Mumbai" />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs text-gray-500 uppercase">Postal Code</label>
                                <input required type="text" className="w-full bg-black/50 border border-white/10 rounded p-2 text-sm focus:border-white/50 outline-none" placeholder="400001" />
                            </div>
                        </div>

                        <button type="submit" className="w-full mt-4 bg-white text-black font-bold py-3 rounded-lg hover:bg-gray-200 transition-colors">
                            Continue to Payment
                        </button>
                    </form>
                  </motion.div>
                )}

                {step === 'payment' && (
                   <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                    <div className="flex items-center gap-3 mb-6 text-accent">
                        <CreditCard size={20} />
                        <h3 className="font-semibold text-white">Payment Details</h3>
                    </div>
                    
                    <div className="bg-white/5 p-4 rounded-lg mb-6 flex justify-between items-center">
                        <span className="text-gray-400">Total Amount</span>
                        <span className="text-xl font-bold">₹{total.toLocaleString()}</span>
                    </div>

                    <form onSubmit={handlePayment} className="space-y-4">
                        <div className="space-y-1">
                            <label className="text-xs text-gray-500 uppercase">Card Number</label>
                            <div className="relative">
                                <CreditCard className="absolute left-3 top-2.5 text-gray-500" size={16} />
                                <input required type="text" className="w-full bg-black/50 border border-white/10 rounded p-2 pl-10 text-sm focus:border-white/50 outline-none font-mono" placeholder="0000 0000 0000 0000" />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs text-gray-500 uppercase">Expiry</label>
                                <input required type="text" className="w-full bg-black/50 border border-white/10 rounded p-2 text-sm focus:border-white/50 outline-none font-mono" placeholder="MM/YY" />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs text-gray-500 uppercase">CVC</label>
                                <input required type="text" className="w-full bg-black/50 border border-white/10 rounded p-2 text-sm focus:border-white/50 outline-none font-mono" placeholder="123" />
                            </div>
                        </div>

                        <button 
                          type="submit" 
                          disabled={isLoading}
                          className="w-full mt-4 bg-accent text-white font-bold py-3 rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
                        >
                            {isLoading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                "Pay & Order"
                            )}
                        </button>
                        <button type="button" onClick={() => setStep('shipping')} className="w-full text-xs text-gray-500 hover:text-white mt-2">Back to shipping</button>
                    </form>
                  </motion.div>
                )}

                {step === 'success' && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }} 
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center py-8"
                  >
                     <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(34,197,94,0.4)]">
                        <CheckCircle size={40} className="text-white" />
                     </div>
                     <h3 className="text-2xl font-bold mb-2">Order Confirmed!</h3>
                     <p className="text-gray-400 max-w-xs mx-auto mb-6">Your bulk order has been placed successfully. A confirmation email has been sent to you.</p>
                     
                     <div className="w-full bg-white/5 rounded p-4 flex items-center gap-3 text-left">
                        <div className="p-2 bg-blue-500/10 rounded text-blue-400">
                            <Truck size={20} />
                        </div>
                        <div>
                            <div className="text-xs text-gray-500 uppercase">Estimated Delivery</div>
                            <div className="font-mono text-sm">3-5 Business Days</div>
                        </div>
                     </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};