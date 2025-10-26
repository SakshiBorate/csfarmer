// import React, { useState } from 'react';
// import { createUserWithEmailAndPassword } from 'firebase/auth';
// import { auth, firestore } from '../../services/firebase';
// import { doc, setDoc } from 'firebase/firestore';
// import { useNavigate } from 'react-router-dom';
// import { TextField, Button, Container, Typography, Select, MenuItem } from '@mui/material';

// const Signup = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [role, setRole] = useState('customer');
//   const navigate = useNavigate();

//   const handleSignup = async () => {
//     try {
//       const userCredential = await createUserWithEmailAndPassword(auth, email, password);
//       await setDoc(doc(firestore, 'users', userCredential.user.uid), {
//         email,
//         role,
//         status: 'pending' // For admin approval
//       });
//       navigate('/');
//     } catch (error) {
//       alert('Signup failed: ' + error.message);
//     }
//   };

//   return (
//     <Container maxWidth="sm">
//       <Typography variant="h4">Sign Up</Typography>
//       <TextField label="Email" fullWidth margin="normal" value={email} onChange={(e) => setEmail(e.target.value)} />
//       <TextField label="Password" type="password" fullWidth margin="normal" value={password} onChange={(e) => setPassword(e.target.value)} />
//       <Select value={role} onChange={(e) => setRole(e.target.value)} fullWidth>
//         <MenuItem value="farmer">Farmer</MenuItem>
//         <MenuItem value="customer">Customer</MenuItem>
//       </Select>
//       <Button variant="contained" onClick={handleSignup}>Sign Up</Button>
//     </Container>
//   );
// };

// export default Signup;

import React, { useState } from "react";
import { auth, firestore } from "../../services/firebase.js";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = async () => {
    try {
      const result = await auth.createUserWithEmailAndPassword(auth, email, password);
      await firestore.setDoc(firestore.doc(firestore, "users", result.user.uid), {
        email,
        role: "customer"
      });
      navigate("/dashboard");
    } catch (err) {
      alert("Signup failed: " + err.message);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Signup (Mock Mode)</h2>
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button onClick={handleSignup}>Sign Up</button>
    </div>
  );
};

export default Signup;
