import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOrderDetails } from '../redux/slices/orderSlice';

const OrderDetailsPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { OrderDetails, loading, error } = useSelector((state) => state.orders);

  useEffect(() => {
    if (id) {
      dispatch(fetchOrderDetails(id));
    }
  }, [dispatch, id]);

  if (loading) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  if (error) {
    return <p className="text-center mt-10 text-red-500">Error: {error}</p>;
  }

  if (!OrderDetails) {
    return <p className="text-center mt-10 text-gray-500">No Order Details Found.</p>;
  }

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6">
      <h2 className="text-2xl md:text-3xl font-bold mb-6">Order Details</h2>

      <div className="p-4 sm:p-6 rounded-lg border">
        {/* Order Info */}
        <div className="flex flex-col sm:flex-row justify-between mb-8">
          <div>
            <h3 className="text-lg md:text-xl font-semibold">
              Order ID: #{OrderDetails._id}
            </h3>
            <p className="text-gray-600">
              {new Date(OrderDetails.createdAt).toLocaleDateString()}
            </p>
          </div>
          <div className="flex flex-col items-start sm:items-end mt-4 sm:mt-0">
            <span
              className={`${
                OrderDetails.isPaid
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
              } px-3 py-1 rounded-full text-sm font-medium mb-2`}
            >
              {OrderDetails.isPaid ? 'Paid' : 'Unpaid'}
            </span>
            <span
              className={`${
                OrderDetails.isDelivered
                  ? 'bg-green-100 text-green-700'
                  : 'bg-yellow-100 text-yellow-700'
              } px-3 py-1 rounded-full text-sm font-medium`}
            >
              {OrderDetails.isDelivered ? 'Delivered' : 'Pending Delivery'}
            </span>
          </div>
        </div>

        {/* Payment & Shipping Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h4 className="text-lg font-semibold mb-2">Payment Info</h4>
            <p>Payment Method: {OrderDetails.paymentMethod}</p>
            <p>Status: {OrderDetails.isPaid ? 'Paid' : 'Unpaid'}</p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-2">Shipping Info</h4>
            <p>Shipping Method: {OrderDetails.shippingMethod || 'Standard'}</p>
            <p>
              Address:{' '}
              {OrderDetails.shippingAddress
                ? `${OrderDetails.shippingAddress.city}, ${OrderDetails.shippingAddress.country}`
                : 'N/A'}
            </p>
          </div>
        </div>

        {/* Products */}
        <div className="overflow-x-auto mb-8">
          <h4 className="text-lg font-semibold mb-4">Products</h4>
          <table className="min-w-full text-gray-600">
            <thead className="bg-gray-100">
              <tr>
                <th className="py-2 px-4">Name</th>
                <th className="py-2 px-4">Unit Price</th>
                <th className="py-2 px-4">Quantity</th>
                <th className="py-2 px-4">Total</th>
              </tr>
            </thead>
            <tbody>
              {OrderDetails.orderItems?.map((item) => (
                <tr key={item.productId} className="border-b hover:bg-gray-50">
                  <td className="py-2 px-4 flex items-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded-lg mr-4"
                    />
                    <Link
                      to={`/product/${item.productId}`}
                      className="text-blue-500 hover:underline"
                    >
                      {item.name}
                    </Link>
                  </td>
                  <td className="py-2 px-4">${Number(item.price).toFixed(2)}</td>
                  <td className="py-2 px-4">{item.quantity}</td>
                  <td className="py-2 px-4">
                    ${(item.price * item.quantity).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Back Link */}
        <Link
          to="/my-orders"
          className="inline-block text-blue-500 hover:underline"
        >
          ← Back to My Orders
        </Link>
      </div>
    </div>
  );
};

export default OrderDetailsPage;
