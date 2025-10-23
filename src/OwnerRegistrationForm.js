import React, { useState } from 'react';
import {
  Container,
  Typography,
  TextField,
  Button,
  MenuItem,
  Grid,
  Box,
  CircularProgress
} from '@mui/material';
import { ownerClient } from './grpcClient';

const ownershipTypes = [
  { value: 1, label: 'Individual Owner' },
  { value: 2, label: 'Builder' },
  { value: 3, label: 'Agent' },
  { value: 4, label: 'Property Manager' },
];

const initialForm = {
  name: '',
  description: '',
  email: '',
  phone: '',
  alternatePhone: '',
  houseAddress: '',
  street: '',
  city: '',
  state: '',
  zipCode: '',
  country: '',
  ownershipType: 1,
};

function OwnerRegistrationForm({ onRegister }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    // Basic validation
    if (!form.name || !form.email || !form.phone || !form.houseAddress) {
      setError('Please fill all required fields.');
      setLoading(false);
      return;
    }

    // Construct owner request matching your proto structure
    const ownerRequest = {
      ownerId: 0, // Will be assigned by server
      name: form.name,
      contactNumber: form.phone,
      email: form.email,
      address: `${form.houseAddress}, ${form.street}, ${form.city}, ${form.state}, ${form.zipCode}, ${form.country}`
        .replace(/,\s*,/g, ',')
        .replace(/^,\s*|,\s*$/g, ''),
      properties: [], // Empty initially
      registeredOn: new Date().toISOString()
    };

    try {
      // Send data to server using gRPC
      ownerClient.createOwner(ownerRequest, {}, (error, response) => {
        setLoading(false);

        if (error) {
          console.error('gRPC Error:', error);
          setError(`Registration failed: ${error.message || 'Server error'}`);
        } else {
          console.log('Owner registered successfully:', response);
          setSuccess(`Owner registered successfully! ID: ${response.ownerId}`);

          // Reset form on success
          setForm(initialForm);

          // Call parent callback if provided
          if (onRegister) {
            onRegister(response);
          }
        }
      });
    } catch (err) {
      setLoading(false);
      console.error('Request Error:', err);
      setError(`Registration failed: ${err.message}`);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 4, mb: 2 }}>
        <Typography variant="h5" gutterBottom>
          Owner Registration
        </Typography>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField label="Name" name="name" value={form.name} onChange={handleChange} fullWidth required />
            </Grid>
            <Grid item xs={12}>
              <TextField label="Description" name="description" value={form.description} onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={12}>
              <TextField label="Email" name="email" value={form.email} onChange={handleChange} fullWidth required />
            </Grid>
            <Grid item xs={12}>
              <TextField label="Phone" name="phone" value={form.phone} onChange={handleChange} fullWidth required />
            </Grid>
            <Grid item xs={12}>
              <TextField label="Alternate Phone" name="alternatePhone" value={form.alternatePhone} onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={12}>
              <TextField label="House Address" name="houseAddress" value={form.houseAddress} onChange={handleChange} fullWidth required />
            </Grid>
            <Grid item xs={6}>
              <TextField label="Street" name="street" value={form.street} onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={6}>
              <TextField label="City" name="city" value={form.city} onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={6}>
              <TextField label="State" name="state" value={form.state} onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={6}>
              <TextField label="Zip Code" name="zipCode" value={form.zipCode} onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={12}>
              <TextField label="Country" name="country" value={form.country} onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={12}>
              <TextField select label="Ownership Type" name="ownershipType" value={form.ownershipType} onChange={handleChange} fullWidth>
                {ownershipTypes.map((type) => (
                  <MenuItem key={type.value} value={type.value}>{type.label}</MenuItem>
                ))}
              </TextField>
            </Grid>
            {error && (
              <Grid item xs={12}>
                <Typography color="error">{error}</Typography>
              </Grid>
            )}
            <Grid item xs={12}>
              <Button type="submit" variant="contained" color="primary" fullWidth>
                Register
              </Button>
            </Grid>
          </Grid>
        </form>
      </Box>
    </Container>
  );
}

export default OwnerRegistrationForm;

