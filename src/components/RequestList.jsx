import React, { useEffect, useState } from "react";
import api from "../api/api";

const RequestList = () => {
  const [requests, setRequests] = useState([]);

  const fetchRequests = () => {
    api.get("/requests")
      .then(res => setRequests(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => fetchRequests(), []);

  return (
    <div>
      <h2>My Requests</h2>
      {requests.map(r => (
        <div key={r.id} style={{ border: "1px solid gray", margin: "5px", padding: "5px" }}>
          <h3>{r.title}</h3>
          <p>{r.description}</p>
          <p>Status: {r.status}</p>
          <p>Created At: {new Date(r.createdAt).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
};

export default RequestList;
