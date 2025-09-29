import logo from '../assets/icons/logo.png';
import ApplePay from '../assets/images/ApplePay.png';
import visa from '../assets/images/visa-logo.png';
import Discover from '../assets/images/Discover.png';
import Master from '../assets/images/Mastercard.png';
import secure from '../assets/images/payment.png';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-12 px-4 md:px-10 lg:px-20">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="max-w-[336px] h-[166px] flex flex-col gap-[16px]">
            <div className="flex items-center gap-2">
              <img src={logo} alt="Plant Logo" className="h-8 w-8" />
              <h1 className="font-medium text-3xl text-white">Ecobazar</h1>
            </div>
            <p className="text-sm text-[#808080]">
              Morbi cursus porttitor enim lobortis molestie. Duis gravida turpis
              dui, eget bibendum magna congue nec.
            </p>
            <div className="flex gap-4">
              <p className="border-b-2 border-[#20B526] text-sm text-white font-medium">
                (219) 555-0114
              </p>
              <p className="text-[#808080] text-base">or</p>
              <p className="border-b-2 border-[#20B526] text-sm text-white font-medium">
                Proxy@gmail.com
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-base font-medium mb-3">My Account</h2>
            <ul className="text-gray-400 text-sm space-y-1">
              <li className='hover:text-white cursor-pointer'>My Account</li>
              <li className='hover:text-white cursor-pointer'>Order History</li>
              <li className='hover:text-white cursor-pointer'>Shopping Cart</li>
              <li className='hover:text-white cursor-pointer'>Wishlist</li>
            </ul>
          </div>

          <div>
            <h2 className="text-base font-medium mb-3">Helps</h2>
            <ul className="text-gray-400 text-sm space-y-1">
              <li className='hover:text-white cursor-pointer'>Contact</li>
              <li className='hover:text-white cursor-pointer'>FAQs</li>
              <li className='hover:text-white cursor-pointer'>Terms & Condition</li>
              <li className='hover:text-white cursor-pointer'>Privacy Policy</li>
            </ul>
          </div>

          <div>
            <h2 className="text-base font-medium mb-3">Proxy</h2>
            <ul className="text-gray-400 text-sm space-y-1">
              <li className='hover:text-white cursor-pointer'>About</li>
              <li className='hover:text-white cursor-pointer'>Shop</li>
              <li className='hover:text-white cursor-pointer'>Product</li>
              <li className='hover:text-white cursor-pointer'>Track Order</li>
            </ul>
          </div>

          <div>
            <h2 className="text-base font-medium mb-3">Categories</h2>
            <ul className="text-gray-400 text-sm space-y-1">
              <li className='hover:text-white cursor-pointer'>Fruit & Vegetables</li>
              <li className='hover:text-white cursor-pointer'>Meat & Fish</li>
              <li className='hover:text-white cursor-pointer'>Bread & Bakery</li>
              <li className='hover:text-white cursor-pointer'>Beauty & Health</li>
            </ul>
          </div>
        </div>


        <div className="flex justify-between items-center mt-10 border-t border-gray-700 pt-4">
          <p className="text-gray-500 text-xs">© Ecobazar eCommerce 2021. All Rights Reserved</p>
          <div className="flex gap-2">

            <div className="bg-gray-900 border border-gray-500 rounded-xl p-2 flex items-center">
              <img src={ApplePay} alt="Apple Pay" className="h-4 w-auto mr-1" />
            </div>

            <div className="bg-gray-900 border border-gray-500 rounded-xl p-2 flex items-center">
              <img src={visa} alt="Visa" className="h-4 w-auto" />
            </div>


            <div className="bg-gray-900 border border-gray-500 rounded-xl p-2 flex items-center">
              <img src={Discover} alt="Discover" className="h-4 w-auto" />
            </div>


            <div className="bg-gray-900 border border-gray-500 rounded-xl p-2 flex items-center">
              <img src={Master} alt="Mastercard" className="h-4 w-auto" />
            </div>


            <div className="bg-gray-900 border border-gray-500 rounded-xl p-2 flex items-center">
              <img src={secure} alt="Secure Payment" className="h-4 w-auto mr-1" />
              <span className="text-white text-xs">Secure <p className="font-bold">Payment</p></span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;