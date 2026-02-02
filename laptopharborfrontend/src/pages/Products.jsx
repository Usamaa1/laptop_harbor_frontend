import React, { useEffect, useState } from 'react';
import api from '../api/api';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);

  // Form State for CreateProduct model
  const [formData, setFormData] = useState({
    productName: '',
    categoryId: '',
    brandId: '',
    description: '',
    warrantyMonths: 12,
    isActive: true
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await api.get('/Products');
      setProducts(res.data);
    } catch (err) {
      console.error("Error loading products", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Hits your POST api/Products endpoint
      await api.post('/Products', formData);
      setShowModal(false);
      fetchProducts();
    } catch (err) {
      alert("Error creating product");
    }
  };

  if (loading) return <div className="p-10">Loading Catalog...</div>;

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Laptop Catalog</h1>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
        >
          + Add New Laptop
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(product => (
          <div key={product.productId} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <img 
              src={product.coverImage || 'https://via.placeholder.com/300x200?text=No+Image'} 
              className="w-full h-40 object-cover rounded-md mb-4"
              alt={product.productName}
            />
            <h3 className="font-bold text-lg">{product.productName}</h3>
            <p className="text-gray-500 text-sm">{product.brandName} | {product.categoryName}</p>
            <div className="mt-4 flex justify-between items-center">
              <span className="text-indigo-600 font-bold">From ${product.minPrice}</span>
              <button className="text-gray-400 hover:text-indigo-600 text-sm">Edit Details</button>
            </div>
          </div>
        ))}
      </div>

      {/* Create Product Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white p-8 rounded-2xl max-w-lg w-full shadow-2xl">
            <h2 className="text-xl font-bold mb-4">Create New Product</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input 
                className="w-full border p-2 rounded" 
                placeholder="Product Name (e.g. Dell XPS 15)" 
                required
                onChange={e => setForm({...formData, productName: e.target.value})}
              />
              <div className="grid grid-cols-2 gap-4">
                <input className="border p-2 rounded" type="number" placeholder="Category ID" onChange={e => setFormData({...formData, categoryId: e.target.value})} />
                <input className="border p-2 rounded" type="number" placeholder="Brand ID" onChange={e => setFormData({...formData, brandId: e.target.value})} />
              </div>
              <textarea 
                className="w-full border p-2 rounded" 
                placeholder="Description" 
                rows="3"
                onChange={e => setFormData({...formData, description: e.target.value})}
              ></textarea>
              <div className="flex justify-end space-x-3">
                <button type="button" onClick={() => setShowModal(false)} className="text-gray-400">Cancel</button>
                <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded">Save Product</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;