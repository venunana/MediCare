import React, { useState, useEffect } from "react";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const MyExportRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const axiosSecure = useAxiosSecure();

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await axiosSecure.get("/api/export/requests/my");
      if (response.data.success) {
        setRequests(response.data.requests || []);
      } else {
        setError("Failed to fetch requests");
      }
    } catch (err) {
      console.error("Error fetching requests:", err);
      setError(err.response?.data?.message || "Failed to fetch requests");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (id) => {
    try {
      const response = await axiosSecure.get(`/api/export/requests/${id}/download`, {
        responseType: "blob",
      });

      // Get filename from Content-Disposition header or use default
      const contentDisposition = response.headers["content-disposition"];
      let filename = `patients_export_${id}.csv`;
      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename="(.+)"/);
        if (filenameMatch) {
          filename = filenameMatch[1];
        }
      }

      // Create blob and download
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Error downloading export:", err);
      alert(err.response?.data?.message || "Failed to download export");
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

  const getStatusColor = (status) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (loading) {
    return (
      <div className="p-8 bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading your export requests...</div>
      </div>
    );
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">My Export Requests</h2>

        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>
        )}

        {requests.length === 0 ? (
          <div className="bg-white p-8 rounded-lg shadow-md text-center text-gray-500">
            No export requests found.{" "}
            <a href="/export-request" className="text-blue-600 hover:underline">
              Create a new export request
            </a>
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
                        Requested at: {formatDate(request.requested_at)}
                      </p>
                    </div>
                    <div className="text-right">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                          request.status
                        )}`}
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
                        <div className="mt-2 text-xs text-gray-600 max-h-32 overflow-y-auto">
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
                            ? `Approved${request.doctor_approved_by_name ? ` by ${request.doctor_approved_by_name}` : ""} on ${formatDate(request.doctor_approved_at)}`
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
                            ? `Approved${request.admin_approved_by_name ? ` by ${request.admin_approved_by_name}` : ""} on ${formatDate(request.admin_approved_at)}`
                            : "Pending"}
                        </span>
                      </div>
                    </div>
                    {request.rejection_reason && (
                      <div className="mt-2 text-sm text-red-600">
                        <span className="font-semibold">Rejection Reason: </span>
                        {request.rejection_reason}
                      </div>
                    )}
                  </div>

                  {/* Download Button */}
                  {request.status === "approved" && request.export_data && (
                    <div className="flex justify-end">
                      <button
                        onClick={() => handleDownload(request.id)}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                      >
                        Download Export
                      </button>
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

export default MyExportRequests;

