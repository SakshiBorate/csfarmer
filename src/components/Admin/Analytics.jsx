import React, { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { Grid, Card, CardContent, Typography } from '@mui/material';
import { fetchAnalyticsData } from '../services/firebase';

const Analytics = () => {
  const [analytics, setAnalytics] = useState({ waterUsage: [], energyUsage: [] });

  useEffect(() => {
    fetchAnalyticsData().then(setAnalytics);
  }, []);

  const chartData = {
    labels: ['Week 1', 'Week 2', 'Week 3'],
    datasets: [
      {
        label: 'Water Usage (L)',
        data: analytics.waterUsage,
        backgroundColor: 'rgba(54, 162, 235, 0.5)',
      },
    ],
  };

  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <Typography variant="h4">System Analytics</Typography>
      </Grid>
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Bar data={chartData} />
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default Analytics;