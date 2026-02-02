import React, { useEffect, useState } from 'react';
import api from '../api/api';

export default function Brands() {
  const [brands, setBrands] = useState([]);
  const [newBrand, setNewBrand] = useState("");

  useEffect(() => { fetchBrands(); }, []);

  const fetchBrands = async () => {
    const res = await api.get('/Brand');
    setBrands(res.data.data || res.data);
  };

  const handleAddBrand = async (e) => {
    e.preventDefault();
    await api.post('/Brand', { brandName: newBrand });
    setNewBrand("");
    fetchBrands();
  };

  const handleDelete = async (id) => {
    if(window.confirm("Delete this brand?")) {
      await api.delete(`/Brand/${id}`);
      fetchBrands();
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Manufacturer Management</h1>
      <form onSubmit={handleAddBrand} className="flex gap-4 mb-8">
        <input 
          className="border p-2 rounded w-64" 
          value={newBrand} 
          onChange={e => setNewBrand(e.target.value)} 
          placeholder="Brand Name (e.g. Apple)" 
        />
        <button className="bg-indigo-600 text-white px-4 py-2 rounded">Add Brand</button>
      </form>

      <div className="grid grid-cols-4 gap-4">
        {brands.map(b => (
          <div key={b.brandId} className="bg-white p-4 rounded shadow flex justify-between">
            <span className="font-medium">{b.brandName}</span>
            <button onClick={() => handleDelete(b.brandId)} className="text-red-500">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}