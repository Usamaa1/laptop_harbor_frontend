import React, { useEffect, useState } from 'react';
import api from '../api/api';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [shipmentForm, setShipmentForm] = useState({ courierName: '', trackingNumber: '' });

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      // Hits your GET api/Order endpoint
      const res = await api.get('/Order');
      setOrders(res.data);
    } catch (err) {
      console.error("Error fetching orders", err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      // Hits your PUT api/Order/{id} to update status
      await api.put(`/Order/${orderId}`, { orderStatus: newStatus });
      fetchOrders(); // Refresh list
    } catch (err) {
      alert("Failed to update status");
    }
  };

  const handleShipmentSubmit = async (e) => {
    e.preventDefault();
    try {
      // Hits your POST api/Shipment endpoint
      await api.post('/Shipment', {
        orderId: selectedOrder.orderId,
        ...shipmentForm
      });
      // Also update order status to 'Shipped'
      await handleUpdateStatus(selectedOrder.orderId, 'Shipped');
      setSelectedOrder(null);
      setShipmentForm({ courierName: '', trackingNumber: '' });
    } catch (err) {
      alert("Error creating shipment");
    }
  };

  if (loading) return <div className="p-10">Loading Orders...</div>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Order Management</h1>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full leading-normal">
          <thead>
            <tr className="bg-gray-100 border-b">
              <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Order ID</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Amount</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.orderId} className="border-b hover:bg-gray-50">
                <td className="px-5 py-4 text-sm font-medium">#{order.orderId}</td>
                <td className="px-5 py-4 text-sm">{new Date(order.createdAt).toLocaleDateString()}</td>
                <td className="px-5 py-4 text-sm font-bold">${order.totalAmount}</td>
                <td className="px-5 py-4 text-sm">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${
                    order.orderStatus === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 
                    order.orderStatus === 'Shipped' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
                  }`}>
                    {order.orderStatus}
                  </span>
                </td>
                <td className="px-5 py-4 text-sm space-x-2">
                  {order.orderStatus === 'Pending' && (
                    <button 
                      onClick={() => setSelectedOrder(order)}
                      className="bg-indigo-600 text-white px-3 py-1 rounded text-xs hover:bg-indigo-700"
                    >
                      Ship Order
                    </button>
                  )}
                  <button 
                    onClick={() => handleUpdateStatus(order.orderId, 'Cancelled')}
                    className="text-red-600 text-xs font-bold hover:underline"
                  >
                    Cancel
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Shipment Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-lg max-w-md w-full">
            <h2 className="text-xl font-bold mb-4">Create Shipment for Order #{selectedOrder.orderId}</h2>
            <form onSubmit={handleShipmentSubmit} className="space-y-4">
              <input 
                className="w-full border p-2 rounded"
                placeholder="Courier Name (e.g., DHL, FedEx)"
                required
                onChange={e => setShipmentForm({...shipmentForm, courierName: e.target.value})}
              />
              <input 
                className="w-full border p-2 rounded"
                placeholder="Tracking Number"
                required
                onChange={e => setShipmentForm({...shipmentForm, trackingNumber: e.target.value})}
              />
              <div className="flex justify-end space-x-2">
                <button type="button" onClick={() => setSelectedOrder(null)} className="px-4 py-2 text-gray-500">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded">Submit Shipment</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;