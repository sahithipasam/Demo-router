import React from "react";
import { Card, CardHeader, CardContent, Typography, Chip, CardActions, Button } from "@mui/material";

const AppointmentCard = ({ data, onCancel }) => {
  return (
    <Card>
      <CardHeader
        title={data.doctor || "Unknown Doctor"}
        subheader={data.department || "Unknown Department"}
      />
      <CardContent>
        <Typography><b>Patient:</b> {data.patientName || "N/A"}</Typography>
        <Typography><b>Phone:</b> {data.phone || "N/A"}</Typography>
        <Typography><b>Date:</b> {data.date || "N/A"}</Typography>
        <Typography><b>Time:</b> {data.time || "N/A"}</Typography>
        <Chip label={data.visitType || "N/A"} color="primary" sx={{ mt: 1 }} />
        <Chip label="Booked" color="success" sx={{ mt: 1, ml: 1 }} />
      </CardContent>
      <CardActions>
        <Button size="small" color="error" onClick={onCancel}>
          Cancel
        </Button>
      </CardActions>
    </Card>
  );
};

export default AppointmentCard;
