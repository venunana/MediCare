import React, { useState, useEffect } from "react";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useRoleCheck from "../../hooks/useRoleCheck";

const ApprovalDashboard = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [rejectReason, setRejectReason] = useState("");
  const [rejectingId, setRejectingId] = useState(null);
  const axiosSecure = useAxiosSecure();
  const [hasAccess, userRole] = useRoleCheck(["Admin", "Doctor"]);

  useEffect(() => {
    if (hasAccess) {
      fetchRequests();
    }
  }, [hasAccess, userRole]);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      setError("");
      let endpoint = "";
      if (userRole === "Doctor") {
        endpoint = "/api/export/requests/pending/doctor";
      } else if (userRole === "Admin") {
        endpoint = "/api/export/requests/pending/admin";
      }

      if (endpoint) {
        const response = await axiosSecure.get(endpoint);
        if (response.data.success) {
          setRequests(response.data.requests || []);
        } else {
          setError("Failed to fetch requests");
        }
      }
    } catch (err) {
      console.error("Error fetching requests:", err);
      setError(err.response?.data?.message || "Failed to fetch requests");
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id, type) => {
    try {
      const endpoint =
        type === "doctor"
          ? `/api/export/requests/${id}/approve-doctor`
          : `/api/export/requests/${id}/approve-admin`;

      const response = await axiosSecure.patch(endpoint);

      if (response.data.success) {
        fetchRequests();
        alert("Request approved successfully!");
      } else {
        alert(response.data.message || "Failed to approve request");
      }
    } catch (err) {
      console.error("Error approving request:", err);
      alert(err.response?.data?.message || "Failed to approve request");
    }
  };

  const handleReject = async (id) => {
    if (!rejectReason.trim()) {
      alert("Please provide a rejection reason");
      return;
    }

    try {
      const response = await axiosSecure.patch(`/api/export/requests/${id}/reject`, {
        reason: rejectReason,
      });

      if (response.data.success) {
        setRejectReason("");
        setRejectingId(null);
        fetchRequests();
        alert("Request rejected successfully!");
      } else {
        alert(response.data.message || "Failed to reject request");
      }
    } catch (err) {
      console.error("Error rejecting request:", err);
      alert(err.response?.data?.message || "Failed to reject request");
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    try {
      return new Date(dateString).toLocaleString();
    } catch {
      return dateString;
    }
  };

  if (!hasAccess) {
    return (
      <div className="p-8 bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-xl text-red-600">Access Denied. Admin or Doctor role required.</div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="p-8 bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading approval requests...</div>
      </div>
    );
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          {userRole === "Doctor" ? "Doctor Approval Dashboard" : "Admin Approval Dashboard"}
        </h2>

        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>
        )}

        {requests.length === 0 ? (
          <div className="bg-white p-8 rounded-lg shadow-md text-center text-gray-500">
            No pending approval requests.
          </div>
        ) : (
          <div className="space-y-4">
            {requests.map((request) => {
              const filters = typeof request.filters === "string"
                ? JSON.parse(request.filters)
                : request.filters || {};
              const selectedFields = typeof request.selected_fields === "string"
                ? JSON.parse(request.selected_fields)
                : request.selected_fields || [];

              const needsDoctorApproval = !request.doctor_approved && userRole === "Doctor";
              const needsAdminApproval =
                request.doctor_approved && !request.admin_approved && userRole === "Admin";

              return (
                <div
                  key={request.id}
                  className="bg-white rounded-lg shadow-md p-6 border border-gray-200"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold">
                        Export Request #{request.id}
                      </h3>
                      <p className="text-sm text-gray-600">
                        Requested by: {request.requested_by_name || "Unknown"} (
                        {request.requested_by_email || "N/A"})
                      </p>
                      <p className="text-sm text-gray-600">
                        Requested at: {formatDate(request.requested_at)}
                      </p>
                    </div>
                    <div className="text-right">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          request.status === "pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : request.status === "approved"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {request.status}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <h4 className="font-semibold mb-2">Format:</h4>
                      <p>{request.format}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Anonymize:</h4>
                      <p>{request.anonymize ? "Yes" : "No"}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Selected Fields:</h4>
                      <p className="text-sm text-gray-600">
                        {selectedFields.length} field(s) selected
                      </p>
                      <details className="mt-2">
                        <summary className="cursor-pointer text-blue-600 text-sm">
                          View fields
                        </summary>
                        <div className="mt-2 text-xs text-gray-600">
                          {selectedFields.join(", ")}
                        </div>
                      </details>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Filters Applied:</h4>
                      {Object.keys(filters).length > 0 ? (
                        <details className="mt-2">
                          <summary className="cursor-pointer text-blue-600 text-sm">
                            View filters
                          </summary>
                          <div className="mt-2 text-xs text-gray-600">
                            {Object.entries(filters).map(([key, value]) => (
                              <div key={key}>
                                {key}: {String(value)}
                              </div>
                            ))}
                          </div>
                        </details>
                      ) : (
                        <p className="text-sm text-gray-600">No filters</p>
                      )}
                    </div>
                  </div>

                  {/* Approval Status */}
                  <div className="mb-4 p-3 bg-gray-50 rounded">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-semibold">Doctor Approval: </span>
                        <span
                          className={
                            request.doctor_approved
                              ? "text-green-600"
                              : "text-yellow-600"
                          }
                        >
                          {request.doctor_approved
                            ? `Approved by ${request.doctor_approved_by_name || "Doctor"} on ${formatDate(request.doctor_approved_at)}`
                            : "Pending"}
                        </span>
                      </div>
                      <div>
                        <span className="font-semibold">Admin Approval: </span>
                        <span
                          className={
                            request.admin_approved
                              ? "text-green-600"
                              : "text-yellow-600"
                          }
                        >
                          {request.admin_approved
                            ? `Approved by ${request.admin_approved_by_name || "Admin"} on ${formatDate(request.admin_approved_at)}`
                            : "Pending"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  {(needsDoctorApproval || needsAdminApproval) && (
                    <div className="flex justify-end space-x-3">
                      {rejectingId === request.id ? (
                        <div className="flex-1 flex items-center space-x-2">
                          <input
                            type="text"
                            value={rejectReason}
                            onChange={(e) => setRejectReason(e.target.value)}
                            placeholder="Enter rejection reason..."
                            className="flex-1 px-3 py-2 border rounded-lg"
                          />
                          <button
                            onClick={() => handleReject(request.id)}
                            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                          >
                            Confirm Reject
                          </button>
                          <button
                            onClick={() => {
                              setRejectingId(null);
                              setRejectReason("");
                            }}
                            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <>
                          <button
                            onClick={() => handleApprove(request.id, userRole.toLowerCase())}
                            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => setRejectingId(request.id)}
                            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                          >
                            Reject
                          </button>
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ApprovalDashboard;

