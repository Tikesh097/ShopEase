import { HiShoppingBag } from 'react-icons/hi';
import { HiArrowPathRoundedSquare, HiOutlineCreditCard } from 'react-icons/hi2';

const FeaturesSection = () => {
  return (
    <section className="px-4 py-16 bg-white">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        {/* Feature 1 */}
        <div className="flex flex-col items-center">
          <div className="p-4 bg-gray-100 rounded-full mb-4">
            <HiShoppingBag className="text-3xl text-black" />
          </div>
          <h4 className="text-lg font-semibold mb-2 tracking-tight">
            Free International Shipping
          </h4>
          <p className="text-gray-600 text-sm tracking-tight">
            On all orders over $100.00
          </p>
        </div>

        {/* Feature 2 */}
        <div className="flex flex-col items-center">
          <div className="p-4 bg-gray-100 rounded-full mb-4">
            <HiArrowPathRoundedSquare className="text-3xl text-black" />
          </div>
          <h4 className="text-lg font-semibold mb-2 tracking-tight">
            45 Days Returns
          </h4>
          <p className="text-gray-600 text-sm tracking-tight">
            Money-back Guarantee
          </p>
        </div>

        {/* Feature 3 */}
        <div className="flex flex-col items-center">
          <div className="p-4 bg-gray-100 rounded-full mb-4">
            <HiOutlineCreditCard className="text-3xl text-black" />
          </div>
          <h4 className="text-lg font-semibold mb-2 tracking-tight">
            Secure Checkout
          </h4>
          <p className="text-gray-600 text-sm tracking-tight">
            100% secure checkout process
          </p>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
