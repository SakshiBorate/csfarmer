import React, { useEffect, useState } from 'react';
import { Grid, Card, CardContent, Typography } from '@mui/material';
import { auth, firestore } from "../../services/firebase.js";

const AdminDashboard = () => {
  const [stats, setStats] = useState({ totalUsers: 0, activeSensors: 0, totalProducts: 0 });

  useEffect(() => {
    fetchSystemStats().then(setStats);
  }, []);

  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <Typography variant="h4">Admin Dashboard</Typography>
      </Grid>
      <Grid item xs={4}>
        <Card>
          <CardContent>
            <Typography>Total Users: {stats.totalUsers}</Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={4}>
        <Card>
          <CardContent>
            <Typography>Active Sensors: {stats.activeSensors}</Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={4}>
        <Card>
          <CardContent>
            <Typography>Total Products: {stats.totalProducts}</Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default AdminDashboard;