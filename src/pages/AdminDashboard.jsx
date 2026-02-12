import React, { useEffect, useState } from "react";
import { getAllRequests, approveRequest, rejectRequest } from "../api/api";
import { Button, Card, CardContent, Typography, Box, Chip } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const [requests, setRequests] = useState([]);
  const navigate = useNavigate();

  const loadRequests = async () => {
    const data = await getAllRequests();
    setRequests(data);
  };

  const handleApprove = async (id) => {
    await approveRequest(id);
    loadRequests();
  };

  const handleReject = async (id) => {
    await rejectRequest(id);
    loadRequests();
  };

  useEffect(() => {
    loadRequests();
  }, []);

return (
  <Box
    sx={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #e0f2fe, #f1f5f9)",
      display: "flex",
      justifyContent: "center",
      py: 6
    }}
  >
    <Box
      sx={{
        width: "100%",
        maxWidth: "1100px",
        px: 3
      }}
    >
      {/* Header */}
      <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        mb={5}
      >
        <Button
          onClick={() => navigate("/")}
          sx={{
            color: "#2563eb",
            fontWeight: "bold",
            textTransform: "none"
          }}
        >
          ← Logout
        </Button>

        <Typography
          variant="h4"
          fontWeight="bold"
          sx={{ color: "#1e293b" }}
        >
          Admin Dashboard
        </Typography>

        <Box />
      </Box>

      {/* Cards */}
      {requests.map((req) => (
        <Card
          key={req.id}
          sx={{
            mb: 3,
            borderRadius: 4,
            backdropFilter: "blur(10px)",
            background: "rgba(255,255,255,0.75)",
            boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
            transition: "0.3s",
            "&:hover": {
              boxShadow: "0 12px 28px rgba(0,0,0,0.12)"
            }
          }}
        >
          <CardContent>
            <Typography variant="h6" fontWeight="bold">
              {req.title}
            </Typography>

            <Typography sx={{ mt: 1, color: "#475569" }}>
              {req.description}
            </Typography>

            <Chip
              label={req.status}
              sx={{
                mt: 2,
                fontWeight: "bold",
                backgroundColor:
                  req.status === "APPROVED"
                    ? "#16a34a"
                    : req.status === "REJECTED"
                    ? "#dc2626"
                    : "#f59e0b",
                color: "#fff"
              }}
            />

            <Box sx={{ mt: 3 }}>
              <Button
                variant="contained"
                onClick={() => handleApprove(req.id)}
                sx={{
                  mr: 2,
                  backgroundColor: "#16a34a",
                  "&:hover": { backgroundColor: "#15803d" }
                }}
              >
                Approve
              </Button>

              <Button
                variant="contained"
                onClick={() => handleReject(req.id)}
                sx={{
                  backgroundColor: "#dc2626",
                  "&:hover": { backgroundColor: "#b91c1c" }
                }}
              >
                Reject
              </Button>
            </Box>
          </CardContent>
        </Card>
      ))}
    </Box>
  </Box>
);



}
