import React from 'react';
import { Container, Typography } from '@mui/material';
import OwnerRegistrationForm from './OwnerRegistrationForm';

function App() {
  // Handler for registration (to be connected to gRPC client)
  const handleRegister = (ownerData) => {
    // TODO: Call gRPC client to register owner
    console.log('Owner registration data:', ownerData);
    // Show success message or handle errors
  };

  return (
    <Container maxWidth="md">
      <Typography variant="h4" gutterBottom>
        Square Feet Property Listing
      </Typography>
      <OwnerRegistrationForm onRegister={handleRegister} />
      {/* Property list and details will go here */}
    </Container>
  );
}

export default App;
