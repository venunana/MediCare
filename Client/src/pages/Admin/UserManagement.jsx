import React, { useState, useEffect } from "react";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const axiosSecure = useAxiosSecure();

  // Fetch users on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await axiosSecure.get("/api/user/get-all");
      if (response.data.success) {
        setUsers(response.data.users || []);
      } else {
        setError("Failed to fetch users");
      }
    } catch (err) {
      console.error("Error fetching users:", err);
      setError(err.response?.data?.message || "Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  // Handle Role Change
  const handleRoleChange = async (userId, newRole) => {
    try {
      const response = await axiosSecure.patch("/api/user/update-role", {
        id: userId,
        role: newRole,
      });

      if (response.data.success) {
        // Update the UI
        const updatedUsers = users.map((user) =>
          user.id === userId ? { ...user, role: newRole } : user
        );
        setUsers(updatedUsers);
        alert(`Role updated to ${newRole}`);
      } else {
        alert("Failed to update role");
      }
    } catch (err) {
      console.error("Error updating role:", err);
      alert(err.response?.data?.message || "Failed to update role");
    }
  };

  // Delete User
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to remove this user?")) {
      try {
        const response = await axiosSecure.delete(`/api/user/delete/${id}`);
        if (response.data.success || response.status === 200) {
          setUsers(users.filter((user) => user.id !== id));
          alert("User deleted successfully");
        } else {
          alert("Failed to delete user");
        }
      } catch (err) {
        console.error("Error deleting user:", err);
        alert(err.response?.data?.message || "Failed to delete user");
      }
    }
  };

  if (loading) {
    return (
      <div className="p-8 bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading users...</div>
      </div>
    );
  }

  if (error && users.length === 0) {
    return (
      <div className="p-8 bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-red-600">{error}</div>
      </div>
    );
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">User Management</h2>
        
        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>
        )}

        {/* Table Container */}
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          {users.length === 0 ? (
            <div className="p-8 text-center text-gray-500">No users found</div>
          ) : (
          <table className="min-w-full leading-normal">
            <thead>
              <tr>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Name / Email
                </th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Current Role
                </th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Change Role
                </th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  {/* Name & Email Column */}
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-full bg-blue-200 flex items-center justify-center text-blue-700 font-bold">
                        {user.name.charAt(0)}
                      </div>
                      <div className="ml-3">
                        <p className="text-gray-900 whitespace-no-wrap font-semibold">
                          {user.name}
                        </p>
                        <p className="text-gray-500 whitespace-no-wrap">
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Current Role Display */}
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                    <span
                      className={`relative inline-block px-3 py-1 font-semibold leading-tight rounded-full 
                      ${(user.role || 'Patient') === 'Admin' ? 'bg-red-200 text-red-900' : ''}
                      ${(user.role || 'Patient') === 'Doctor' ? 'bg-green-200 text-green-900' : ''}
                      ${(user.role || 'Patient') === 'Nurse' ? 'bg-yellow-200 text-yellow-900' : ''}
                      ${(user.role || 'Patient') === 'Patient' ? 'bg-gray-200 text-gray-900' : ''}
                      ${(user.role || 'Patient') === 'Staff' ? 'bg-blue-200 text-blue-900' : ''}
                      `}
                    >
                      {user.role || 'Patient'}
                    </span>
                  </td>

                  {/* Role Dropdown */}
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                    <select
                      value={user.role || 'Patient'}
                      onChange={(e) => handleRoleChange(user.id, e.target.value)}
                      className="block w-full bg-white border border-gray-300 hover:border-gray-400 px-4 py-2 pr-8 rounded shadow leading-tight focus:outline-none focus:shadow-outline"
                    >
                      <option value="Doctor">Doctor</option>
                      <option value="Nurse">Nurse</option>
                      <option value="Admin">Admin</option>
                      <option value="Patient">Patient</option>
                      <option value="Staff">Staff</option>
                    </select>
                  </td>

                  {/* Actions */}
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                    <button
                      onClick={() => handleDelete(user.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserManagement;

