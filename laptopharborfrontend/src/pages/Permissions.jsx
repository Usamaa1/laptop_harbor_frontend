import React, { useEffect, useState } from 'react';
import api from '../api/api';

export default function Permissions() {
  const [roles, setRoles] = useState([]);
  const [permissions, setPermissions] = useState([]);
  const [mappings, setMappings] = useState([]); // List of RoleId-PermissionId

  useEffect(() => {
    const init = async () => {
      const [rRes, pRes, rpRes] = await Promise.all([
        api.get('/Role'),
        api.get('/Permission'),
        api.get('/RolePermission')
      ]);
      setRoles(rRes.data);
      setPermissions(pRes.data);
      setMappings(rpRes.data);
    };
    init();
  }, []);

  const togglePermission = async (roleId, permissionId) => {
    const exists = mappings.find(m => m.roleId === roleId && m.permissionId === permissionId);
    
    if (exists) {
      await api.delete(`/RolePermission/${roleId}/${permissionId}`);
    } else {
      await api.post('/RolePermission', { roleId, permissionId });
    }
    
    // Refresh mappings
    const res = await api.get('/RolePermission');
    setMappings(res.data);
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Security & Access Matrix</h1>
      <div className="overflow-x-auto bg-white rounded shadow">
        <table className="min-w-full text-left">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="p-4">Permission / Path</th>
              {roles.map(r => <th key={r.roleId} className="p-4 text-center">{r.roleName}</th>)}
            </tr>
          </thead>
          <tbody>
            {permissions.map(p => (
              <tr key={p.permissionId} className="border-b hover:bg-gray-50">
                <td className="p-4">
                  <div className="font-bold">{p.permissionName}</div>
                  <div className="text-xs text-gray-400">{p.permissionPath}</div>
                </td>
                {roles.map(r => (
                  <td key={r.roleId} className="p-4 text-center">
                    <input 
                      type="checkbox" 
                      className="w-5 h-5 accent-indigo-600"
                      checked={mappings.some(m => m.roleId === r.roleId && m.permissionId === p.permissionId)}
                      onChange={() => togglePermission(r.roleId, p.permissionId)}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}