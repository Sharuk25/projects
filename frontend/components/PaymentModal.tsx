
import React, { useState, useEffect, useMemo } from 'react';
import { Property } from '../types';
import { CloseIcon, UpiIcon, BankIcon, PercentageIcon } from './icons';

interface PaymentModalProps {
  property: Property;
  onClose: () => void;
  onSuccess: (propertyId: number) => void;
}

const INTEREST_RATE = 8.5; 

const PaymentModal: React.FC<PaymentModalProps> = ({ property, onClose, onSuccess }) => {
  const isRental = property.listingType === 'rent';
  const [activeTab, setActiveTab] = useState<'upi' | 'bank' | 'emi'>(isRental ? 'upi' : 'emi');
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success'>('idle');

  // EMI state
  const [downPayment, setDownPayment] = useState(property.price * 0.2); 
  const [tenureYears, setTenureYears] = useState(20); 

  const price = isRental ? property.rentPrice || 0 : property.price;
  const actionNoun = isRental ? 'Rental' : (activeTab === 'emi' ? 'Loan Application' : 'Purchase');
  const successVerb = isRental ? 'rented' : (activeTab === 'emi' ? 'application submitted' : 'booked');

  const { loanAmount, monthlyEmi } = useMemo(() => {
    if (isRental || activeTab !== 'emi') return { loanAmount: 0, monthlyEmi: 0 };

    const principal = property.price - downPayment;
    if (principal <= 0) return { loanAmount: 0, monthlyEmi: 0 };

    const monthlyRate = INTEREST_RATE / 12 / 100;
    const numberOfMonths = tenureYears * 12;

    if (monthlyRate === 0) {
      return { loanAmount: principal, monthlyEmi: principal / numberOfMonths };
    }

    const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfMonths)) / (Math.pow(1 + monthlyRate, numberOfMonths) - 1);
    
    return { loanAmount: principal, monthlyEmi: emi };

  }, [downPayment, tenureYears, property.price, isRental, activeTab]);

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && paymentStatus !== 'processing') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [onClose, paymentStatus]);

  const handleConfirmPayment = () => {
    setPaymentStatus('processing');
    setTimeout(() => {
      onSuccess(property.id);
      setPaymentStatus('success');
    }, 2000);
  };

  const formatPrice = (p: number, options?: Intl.NumberFormatOptions) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      ...options
    }).format(p);
  };
  
  const renderContent = () => {
      if (paymentStatus === 'success') {
          return (
              <div className="text-center p-8">
                  <div className="mx-auto mb-4 h-16 w-16 flex items-center justify-center rounded-full bg-emerald-100">
                      <svg className="h-10 w-10 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800">{actionNoun} Confirmed!</h3>
                  <p className="text-slate-600 mt-2">Your {successVerb} for "{property.address}" was successful. You can view it in 'My Properties'.</p>
                  <button
                    onClick={onClose}
                    className="mt-6 bg-blue-700 text-white font-semibold py-2 px-8 rounded-lg hover:bg-blue-800 transition"
                  >
                    View My Properties
                  </button>
              </div>
          );
      }

      return (
        <>
            <div className="p-6 border-b">
                <h3 className="text-lg font-semibold text-slate-800">{isRental ? 'Rental Summary' : 'Purchase Summary'}:</h3>
                <p className="text-slate-700">{property.address}, {property.city}</p>
                <p className="text-2xl font-bold text-blue-700 mt-2">{formatPrice(price)} {isRental && <span className="text-lg font-medium text-slate-500">/ month</span>}</p>
            </div>
            <div className="p-6">
                <div className="border-b border-slate-200">
                    <nav className="-mb-px flex space-x-6 overflow-x-auto" aria-label="Tabs">
                         {!isRental && (
                           <button
                                onClick={() => setActiveTab('emi')}
                                className={`${activeTab === 'emi' ? 'border-blue-600 text-blue-700' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 transition-colors`}
                            >
                                <PercentageIcon />
                                <span>Pay with EMI</span>
                            </button>
                        )}
                        <button
                            onClick={() => setActiveTab('upi')}
                            className={`${activeTab === 'upi' ? 'border-blue-600 text-blue-700' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 transition-colors`}
                        >
                            <UpiIcon />
                            <span>Pay with UPI</span>
                        </button>
                        <button
                            onClick={() => setActiveTab('bank')}
                            className={`${activeTab === 'bank' ? 'border-blue-600 text-blue-700' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 transition-colors`}
                        >
                           <BankIcon />
                            <span>Bank Transfer</span>
                        </button>
                    </nav>
                </div>
                <div className="pt-6">
                    {activeTab === 'emi' && !isRental && (
                        <div className="space-y-4">
                            <h4 className="font-semibold text-slate-700 text-lg">EMI Calculator</h4>
                             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="downPayment" className="block text-sm font-medium text-slate-600">Down Payment</label>
                                    <input type="number" id="downPayment" value={downPayment} onChange={e => setDownPayment(Math.max(0, Number(e.target.value)))} className="mt-1 w-full p-2 border border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500" />
                                </div>
                                 <div>
                                    <label htmlFor="tenure" className="block text-sm font-medium text-slate-600">Loan Tenure (Years)</label>
                                    <select id="tenure" value={tenureYears} onChange={e => setTenureYears(Number(e.target.value))} className="mt-1 w-full p-2 border border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500 bg-white">
                                        {[5, 10, 15, 20, 25, 30].map(y => <option key={y} value={y}>{y} years</option>)}
                                    </select>
                                </div>
                            </div>
                            <div className="bg-slate-50 p-4 rounded-lg space-y-2 text-sm">
                                <div className="flex justify-between"><span>Loan Amount:</span> <span className="font-medium">{formatPrice(loanAmount)}</span></div>
                                <div className="flex justify-between"><span>Interest Rate:</span> <span className="font-medium">{INTEREST_RATE}% p.a.</span></div>
                                <hr className="my-2"/>
                                {loanAmount > 0 ? (
                                    <div className="flex justify-between items-center text-lg">
                                        <span className="font-semibold text-slate-800">Monthly EMI:</span>
                                        <span className="font-bold text-blue-700">{formatPrice(monthlyEmi)}</span>
                                    </div>
                                ) : (
                                    <div className="text-center text-emerald-700 font-semibold py-2">No loan needed with this down payment!</div>
                                )}
                            </div>
                        </div>
                    )}
                    {activeTab === 'upi' && (
                        <div className="text-center bg-slate-50 p-6 rounded-lg">
                            <h4 className="font-semibold text-slate-700">Scan QR or use UPI ID</h4>
                            <div className="my-4 p-2 bg-white inline-block rounded-lg border">
                                <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=propertypulse@okhdfcbank&am=${price}`} alt="UPI QR Code" />
                            </div>
                            <p className="text-slate-600">UPI ID: <span className="font-mono bg-slate-200 p-1 rounded">propertypulse@okhdfcbank</span></p>
                        </div>
                    )}
                    {activeTab === 'bank' && (
                         <div className="space-y-4 bg-slate-50 p-6 rounded-lg">
                            <h4 className="font-semibold text-slate-700">Bank Account Details</h4>
                            <div className="text-sm text-slate-800">
                                <p><strong>Account Name:</strong> Property Pulse Realty Inc.</p>
                                <p><strong>Account Number:</strong> 0123 4567 8901</p>
                                <p><strong>Bank Name:</strong> Global Trust Bank</p>
                                <p><strong>IFSC Code:</strong> GTB0000123</p>
                            </div>
                         </div>
                    )}
                </div>
            </div>
            <div className="bg-gray-50 px-6 py-4 flex justify-end">
                <button
                    onClick={handleConfirmPayment}
                    disabled={paymentStatus === 'processing' || (activeTab === 'emi' && loanAmount <= 0)}
                    className="w-full sm:w-auto bg-amber-500 text-white font-semibold py-3 px-8 rounded-lg hover:bg-amber-600 transition-all duration-300 disabled:bg-slate-400 disabled:cursor-not-allowed flex items-center justify-center space-x-2 transform active:scale-95"
                >
                    {paymentStatus === 'processing' && <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>}
                    <span>{paymentStatus === 'processing' ? 'Processing...' : (activeTab === 'emi' ? 'Apply for Loan' : `Confirm ${actionNoun}`)}</span>
                </button>
            </div>
        </>
      );
  };


  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 z-40 flex justify-center items-center p-4 animate-in fade-in-0 duration-300"
      aria-labelledby="modal-title"
      role="dialog"
      aria-modal="true"
      onClick={paymentStatus !== 'processing' ? onClose : undefined}
    >
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-lg transform transition-all animate-in fade-in-0 zoom-in-95 slide-in-from-bottom-5 duration-300 overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4 border-b border-slate-200">
          <h2 id="modal-title" className="text-xl font-semibold text-slate-800">Complete Your {actionNoun}</h2>
          <button
            onClick={paymentStatus !== 'processing' ? onClose : undefined}
            disabled={paymentStatus === 'processing'}
            className="text-slate-400 hover:text-slate-600 transition disabled:cursor-not-allowed"
            aria-label="Close modal"
          >
            <CloseIcon />
          </button>
        </div>
        {renderContent()}
      </div>
    </div>
  );
};

export default PaymentModal;
