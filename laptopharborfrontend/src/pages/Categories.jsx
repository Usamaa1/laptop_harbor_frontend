import React, { useEffect, useState } from 'react';
import api from '../api/api';

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ categoryName: '', parentCategoryId: null });

  useEffect(() => { fetchCategories(); }, []);

  const fetchCategories = async () => {
    const res = await api.get('/Category');
    setCategories(res.data);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('CategoryName', form.categoryName);
    if(form.parentCategoryId) formData.append('ParentCategoryId', form.parentCategoryId);
    
    await api.post('/Category', formData); // Using FormForm as per your controller
    fetchCategories();
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Product Categories</h1>
      <div className="grid grid-cols-3 gap-8">
        <form onSubmit={handleSave} className="bg-white p-6 rounded shadow h-fit">
          <h3 className="font-bold mb-4">Add Category</h3>
          <input className="w-full border p-2 mb-4" placeholder="Category Name" 
                 onChange={e => setForm({...form, categoryName: e.target.value})} />
          <select className="w-full border p-2 mb-4" onChange={e => setForm({...form, parentCategoryId: e.target.value})}>
            <option value="">No Parent (Top Level)</option>
            {categories.map(c => <option key={c.categoryId} value={c.categoryId}>{c.categoryName}</option>)}
          </select>
          <button className="w-full bg-indigo-600 text-white p-2 rounded">Save</button>
        </form>

        <div className="col-span-2 bg-white p-6 rounded shadow">
          {categories.filter(c => !c.parentCategoryId).map(parent => (
            <div key={parent.categoryId} className="mb-4">
              <div className="font-bold p-2 bg-gray-50 border-l-4 border-indigo-500">{parent.categoryName}</div>
              <div className="ml-6 mt-2 space-y-1">
                {categories.filter(sub => sub.parentCategoryId === parent.categoryId).map(sub => (
                  <div key={sub.categoryId} className="text-sm text-gray-600 border-b py-1">└ {sub.categoryName}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}