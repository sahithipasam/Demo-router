import React, { useState } from "react";
import {
  TextField,
  Button,
  MenuItem,
  Stack,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox,
} from "@mui/material";
import { DatePicker, TimePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";

// Doctor & department lists
export const doctors = [
  "Dr. Rao – Cardiology",
  "Dr. Meera – Dermatology",
  "Dr. Arjun – Pediatrics",
  "Dr. Kavita – General Medicine",
];

export const departments = [
  "Cardiology",
  "Dermatology",
  "Pediatrics",
  "General Medicine",
];

const AppointmentForm = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    patientName: "",
    phone: "",
    email: "",
    doctor: "",
    department: "",
    date: null,
    time: null,
    visitType: "New",
    notes: "",
    consent: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Required validation
    if (
      !formData.patientName ||
      !formData.phone ||
      !formData.doctor ||
      !formData.department ||
      !formData.date ||
      !formData.time ||
      !formData.consent
    )
      return;

    onAdd(formData);

    // Reset form
    setFormData({
      patientName: "",
      phone: "",
      email: "",
      doctor: "",
      department: "",
      date: null,
      time: null,
      visitType: "New",
      notes: "",
      consent: false,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack spacing={2}>
        <TextField
          label="Patient Name"
          name="patientName"
          value={formData.patientName}
          onChange={handleChange}
          required
          fullWidth
        />

        <TextField
          label="Phone Number"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
          fullWidth
        />

        <TextField
          label="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          fullWidth
        />

        <TextField
          select
          label="Doctor"
          name="doctor"
          value={formData.doctor}
          onChange={handleChange}
          required
          fullWidth
        >
          {doctors.map((d) => (
            <MenuItem key={d} value={d}>
              {d}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          select
          label="Department"
          name="department"
          value={formData.department}
          onChange={handleChange}
          required
          fullWidth
        >
          {departments.map((d) => (
            <MenuItem key={d} value={d}>
              {d}
            </MenuItem>
          ))}
        </TextField>

        <DatePicker
          label="Appointment Date"
          value={formData.date}
          onChange={(newValue) =>
            setFormData((prev) => ({ ...prev, date: newValue }))
          }
          renderInput={(params) => <TextField {...params} required fullWidth />}
        />

        <TimePicker
          label="Appointment Time"
          value={formData.time}
          onChange={(newValue) =>
            setFormData((prev) => ({ ...prev, time: newValue }))
          }
          renderInput={(params) => <TextField {...params} required fullWidth />}
        />

        <FormControl>
          <FormLabel>Visit Type</FormLabel>
          <RadioGroup
            row
            name="visitType"
            value={formData.visitType}
            onChange={handleChange}
          >
            <FormControlLabel value="New" control={<Radio />} label="New" />
            <FormControlLabel value="Follow-up" control={<Radio />} label="Follow-up" />
          </RadioGroup>
        </FormControl>

        <TextField
          label="Symptoms / Notes"
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          multiline
          rows={3}
          fullWidth
          inputProps={{ maxLength: 200 }}
        />

        <FormControlLabel
          control={
            <Checkbox
              name="consent"
              checked={formData.consent}
              onChange={handleChange}
            />
          }
          label="I agree to clinic policies"
        />

        <Stack direction="row" spacing={2}>
          <Button type="submit" variant="contained" fullWidth>
            Submit
          </Button>
          <Button
            type="button"
            variant="outlined"
            fullWidth
            onClick={() =>
              setFormData({
                patientName: "",
                phone: "",
                email: "",
                doctor: "",
                department: "",
                date: null,
                time: null,
                visitType: "New",
                notes: "",
                consent: false,
              })
            }
          >
            Reset
          </Button>
        </Stack>
      </Stack>
    </form>
  );
};

export default AppointmentForm;
