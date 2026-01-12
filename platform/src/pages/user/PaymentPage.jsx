import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSnackbar } from "../../context/SnackbarContext";

const PaymentPage = () => {
    const { bookingId } = useParams();
    const navigate = useNavigate();
    const { showSnackbar } = useSnackbar();

    const handlePaymentClick = () => {
        showSnackbar("Payment gateway integration is currently under development. Please check back soon!", "info");
    };

    return (
        <div className="min-h-screen bg-lightCream py-12 px-4">
            <div className="max-w-7xl mx-auto px-4 mt-20">
                <div className="mb-12">
                    <h1 className="luxury-heading text-4xl text-darkBrown mb-2">Complete Payment</h1>
                    <p className="elegant-text text-darkBrown/70">Securely finalize your booking</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Payment Form */}
                    <div className="lg:col-span-2 bg-white border border-warmBrown/20 p-8">
                        <div className="mb-6">
                            <h2 className="luxury-heading text-xl text-darkBrown mb-4">Payment Details</h2>
                            <div className="bg-cream border border-warmBrown/20 p-4 mb-6">
                                <p className="elegant-text text-darkBrown">
                                    <strong>Booking Reference:</strong> <span className="font-mono text-warmBrown">{bookingId}</span>
                                </p>
                            </div>
                        </div>

                        {/* Payment Method Selection */}
                        <div className="space-y-6">
                            <div>
                                <h3 className="font-heading text-darkBrown mb-4">Select Payment Method</h3>
                                <div className="space-y-3">
                                    <label className="flex items-center p-4 border border-warmBrown/30 bg-cream/30 cursor-pointer refined-transition hover:border-warmBrown">
                                        <input
                                            type="radio"
                                            name="paymentMethod"
                                            value="card"
                                            defaultChecked
                                            className="mr-3 text-warmBrown focus:ring-warmBrown"
                                        />
                                        <span className="elegant-text text-darkBrown">Credit/Debit Card</span>
                                    </label>
                                    <label className="flex items-center p-4 border border-warmBrown/30 bg-cream/30 cursor-pointer refined-transition hover:border-warmBrown">
                                        <input
                                            type="radio"
                                            name="paymentMethod"
                                            value="upi"
                                            className="mr-3 text-warmBrown focus:ring-warmBrown"
                                        />
                                        <span className="elegant-text text-darkBrown">UPI</span>
                                    </label>
                                    <label className="flex items-center p-4 border border-warmBrown/30 bg-cream/30 cursor-pointer refined-transition hover:border-warmBrown">
                                        <input
                                            type="radio"
                                            name="paymentMethod"
                                            value="netbanking"
                                            className="mr-3 text-warmBrown focus:ring-warmBrown"
                                        />
                                        <span className="elegant-text text-darkBrown">Net Banking</span>
                                    </label>
                                </div>
                            </div>

                            <button
                                onClick={handlePaymentClick}
                                className="w-full border-2 border-warmBrown text-warmBrown py-4 font-body text-sm tracking-widest uppercase refined-transition hover:bg-warmBrown hover:text-cream"
                            >
                                Proceed to Payment
                            </button>

                            <button
                                onClick={() => navigate("/my-bookings")}
                                className="w-full border border-warmBrown/30 text-darkBrown/70 py-3 font-body text-sm tracking-widest uppercase refined-transition hover:border-warmBrown hover:text-darkBrown"
                            >
                                Back to Bookings
                            </button>
                        </div>
                    </div>

                    {/* Payment Summary Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="bg-white border border-warmBrown/20 p-6 sticky top-24">
                            <h2 className="luxury-heading text-xl text-darkBrown mb-4">Payment Summary</h2>

                            <div className="space-y-3 mb-6 pb-6 border-b border-warmBrown/20">
                                <div className="flex justify-between text-darkBrown/70">
                                    <span className="elegant-text">Booking Reference</span>
                                    <span className="font-body font-mono text-xs">{bookingId?.slice(0, 8)}...</span>
                                </div>
                            </div>

                            <div className="bg-cream border border-warmBrown/20 p-4">
                                <p className="elegant-text text-sm text-darkBrown">
                                    <strong>Secure Payment:</strong> Your payment information is encrypted and secure.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaymentPage;
