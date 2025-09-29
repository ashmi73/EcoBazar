import freeShipping from '../assets/icons/free-shipping.png';
import customerService from '../assets/icons/customer-service.png';
import securePayment from '../assets/icons/payment.png';
import moneyGuarantee from '../assets/icons/money-back.png';

const Features = () => {
    return (
        <div className="w-full max-w-[82.5rem] mx-auto shadow-md border border-gray-200 rounded-lg bg-white px-4 py-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-16">
                {/* Free Shipping */}
                <div className="flex items-start lg:items-center space-x-4">
                    <img src={freeShipping} alt="Free Shipping" className="h-10 w-10" />
                    <div className="flex flex-col">
                        <span className="text-Gray900 text-lg font-poppins600">Free Shipping</span>
                        <span className="text-Gray5 text-sm font-poppins400">Free shipping on all your orders</span>
                    </div>
                </div>
                {/* Customer Support */}
                <div className="flex items-start lg:items-center space-x-4">
                    <img src={customerService} alt="Customer Service" className="h-10 w-10" />
                    <div className="flex flex-col">
                        <span className="text-Gray9 text-lg font-poppins600">Customer Support 24/7</span>
                        <span className="text-Gray5 text-sm font-poppins400">Instant access to Support</span>
                    </div>
                </div>
                {/* Secure Payment */}
                <div className="flex items-start lg:items-center space-x-4">
                    <img src={securePayment} alt="Secure Payment" className="h-10 w-10" />
                    <div className="flex flex-col">
                        <span className="text-Gray9 text-lg font-poppins600">100% Secure Payment</span>
                        <span className="text-Gray5 text-sm font-poppins400">We ensure your money is safe</span>
                    </div>
                </div>
                {/* Money-Back Guarantee */}
                <div className="flex items-start lg:items-center space-x-4">
                    <img src={moneyGuarantee} alt="Money Guarantee" className="h-10 w-10" />
                    <div className="flex flex-col">
                        <span className="text-Gray9 text-lg font-poppins600">Money-Back Guarantee</span>
                        <span className="text-Gray5 text-sm font-poppins400">30 Days Money-Back Guarantee</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Features;

