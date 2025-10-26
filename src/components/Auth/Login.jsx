// import React, { useState } from 'react';
// import { signInWithEmailAndPassword } from 'firebase/auth';
// import { auth } from '../../services/firebase';
// import { useNavigate } from 'react-router-dom';
// import { TextField, Button, Container, Typography } from '@mui/material';

// const Login = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const navigate = useNavigate();

//   const handleLogin = async () => {
//     try {
//       await signInWithEmailAndPassword(auth, email, password);
//       navigate('/dashboard'); // Redirect based on role (handled in AuthContext)
//     } catch (error) {
//       alert('Login failed: ' + error.message);
//     }
//   };

//   return (
//     <Container maxWidth="sm">
//       <Typography variant="h4">Login</Typography>
//       <TextField label="Email" fullWidth margin="normal" value={email} onChange={(e) => setEmail(e.target.value)} />
//       <TextField label="Password" type="password" fullWidth margin="normal" value={password} onChange={(e) => setPassword(e.target.value)} />
//       <Button variant="contained" onClick={handleLogin}>Login</Button>
//       <Button onClick={() => navigate('/signup')}>Sign Up</Button>
//     </Container>
//   );
// };

// export default Login;


import React, { useState } from "react";
import { auth } from "../../services/firebase.js";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const result = await auth.signInWithEmailAndPassword(auth, email, password);
      console.log("Logged in:", result.user);
      navigate("/dashboard");
    } catch (err) {
      alert("Login failed: " + err.message);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Login (Mock Mode)</h2>
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;
