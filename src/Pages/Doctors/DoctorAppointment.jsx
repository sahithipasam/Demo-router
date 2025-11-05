import React, { useState } from "react";
import { Box, Divider, Grid, Snackbar, Toolbar, Typography } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import AppointmentForm from "./AppointmentForm";
import AppointmentCard from "./AppointmentCard";

const DoctorAppointment = () => {
  const [appointments, setAppointments] = useState([]);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const handleAddAppointment = (data) => {
    // Convert dayjs objects to strings
    const newAppointment = {
      id: Date.now(),
      ...data,
      date: data.date ? data.date.format("YYYY-MM-DD") : "",
      time: data.time ? data.time.format("HH:mm") : "",
    };
    setAppointments((prev) => [...prev, newAppointment]);
    setSnackbarOpen(true);
  };

  const handleCancel = (id) => {
    setAppointments((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box sx={{ p: 3 }}>
        <Toolbar />

        <Typography variant="h4" sx={{ textAlign: "center", mb: 3, color: "#ff6600" }}>
          Book Doctor Appointment
        </Typography>

        <Box
          sx={{
            p: 3,
            mb: 4,
            border: "1px solid #ccc",
            borderRadius: 2,
            boxShadow: 2,
            backgroundColor: "#fafafa",
          }}
        >
          <AppointmentForm onAdd={handleAddAppointment} />
        </Box>

        <Divider sx={{ my: 3 }} />

        <Grid container spacing={2}>
          {appointments.map((appointment) => (
            <Grid item xs={12} sm={6} md={4} key={appointment.id}>
              <AppointmentCard
                data={appointment}
                onCancel={() => handleCancel(appointment.id)}
              />
            </Grid>
          ))}
        </Grid>

        <Snackbar
          open={snackbarOpen}
          autoHideDuration={3000}
          onClose={() => setSnackbarOpen(false)}
          message="Appointment booked successfully!"
        />
      </Box>
    </LocalizationProvider>
  );
};

export default DoctorAppointment;
