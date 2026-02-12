import React, { useEffect, useState } from "react";
import api from "../api/api";

const AdminRequestList = () => {
  const [requests, setRequests] = useState([]);

  const fetchRequests = () => {
    api.get("/admin/all")
      .then(res => setRequests(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => fetchRequests(), []);

  const handleApprove = (id) => api.put(`/admin/${id}/approve`).then(fetchRequests);
  const handleReject = (id) => api.put(`/admin/${id}/reject`).then(fetchRequests);

  return (
    <div>
      <h2>Admin Panel</h2>
      {requests.map(r => (
        <div key={r.id} style={{ border: "1px solid gray", margin: "5px", padding: "5px" }}>
          <h3>{r.title}</h3>
          <p>{r.description}</p>
          <p>Status: {r.status}</p>
          <p>Created At: {new Date(r.createdAt).toLocaleString()}</p>
          {r.status === "PENDING" && (
            <>
              <button onClick={() => handleApprove(r.id)}>Approve</button>
              <button onClick={() => handleReject(r.id)}>Reject</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
};

export default AdminRequestList;
