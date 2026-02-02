// src/pages/Dashboard.js
import React, { useEffect, useState } from 'react';
import api from '../api/api';

export default function Dashboard() {
  const [data, setData] = useState({ orders: 0, products: 0 });

  useEffect(() => {
    const fetchData = async () => {
      const [oRes, pRes] = await Promise.all([api.get('/Order'), api.get('/Products')]);
      setData({ orders: oRes.data.length, products: pRes.data.length });
    };
    fetchData();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Business Overview</h1>
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded shadow border-l-4 border-blue-500">
          <p className="text-gray-500">Total Orders</p>
          <p className="text-4xl font-black">{data.orders}</p>
        </div>
        <div className="bg-white p-6 rounded shadow border-l-4 border-green-500">
          <p className="text-gray-500">Catalog Size</p>
          <p className="text-4xl font-black">{data.products}</p>
        </div>
      </div>
    </div>
  );
}