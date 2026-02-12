import React, { useEffect, useState } from "react";
import { getUserRequests, createRequest } from "../api/api";
import { Button, TextField, Card, CardContent, Typography, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function UserDashboard() {
  const [requests, setRequests] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const loadRequests = async () => {
    const data = await getUserRequests();
    setRequests(data);
  };

  const handleCreate = async () => {
    if (!title || !description) return alert("Please fill all fields!");
    await createRequest(title, description);
    setTitle("");
    setDescription("");
    loadRequests();
  };

  useEffect(() => {
    loadRequests();
  }, []);

return (
  <Box
    sx={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #e0f2fe, #f8fafc)",
      display: "flex",
      justifyContent: "center",
      py: 6
    }}
  >
    <Box
      sx={{
        width: "100%",
        maxWidth: "1000px",
        px: 3
      }}
    >
      {/* Header */}
      <Box display="flex" alignItems="center" mb={5}>
        <Button
          onClick={() => navigate(-1)}
          sx={{
            mr: 2,
            color: "#2563eb",
            fontWeight: "bold",
            textTransform: "none"
          }}
        >
          ← Back
        </Button>

        <Typography
          variant="h4"
          fontWeight="bold"
          sx={{ color: "#1e293b" }}
        >
          User Dashboard
        </Typography>
      </Box>

      {/* Create Request */}
      <Card
        sx={{
          mb: 4,
          borderRadius: 4,
          background: "rgba(255,255,255,0.8)",
          backdropFilter: "blur(8px)",
          boxShadow: "0 8px 24px rgba(0,0,0,0.08)"
        }}
      >
        <CardContent>
          <Typography variant="h6" mb={2} fontWeight="bold">
            Create New Request
          </Typography>

          <TextField
            label="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            fullWidth
            margin="normal"
          />

          <TextField
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            fullWidth
            margin="normal"
          />

          <Button
            variant="contained"
            onClick={handleCreate}
            sx={{
              mt: 2,
              backgroundColor: "#2563eb",
              "&:hover": { backgroundColor: "#1d4ed8" }
            }}
          >
            Submit Request
          </Button>
        </CardContent>
      </Card>

      {/* Requests */}
      {requests.map((req) => (
        <Card
          key={req.id}
          sx={{
            mb: 3,
            borderRadius: 4,
            background: "rgba(255,255,255,0.75)",
            backdropFilter: "blur(10px)",
            boxShadow: "0 8px 20px rgba(0,0,0,0.07)"
          }}
        >
          <CardContent>
            <Typography fontWeight="bold">
              {req.title}
            </Typography>

            <Typography sx={{ mt: 1, color: "#475569" }}>
              {req.description}
            </Typography>

            <Typography
              sx={{
                mt: 2,
                fontWeight: "bold",
                color:
                  req.status === "APPROVED"
                    ? "#16a34a"
                    : req.status === "REJECTED"
                    ? "#dc2626"
                    : "#f59e0b"
              }}
            >
              Status: {req.status}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Box>
  </Box>
);



}
