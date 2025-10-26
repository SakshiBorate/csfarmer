import React, { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import { Grid, Card, CardContent, Typography } from '@mui/material';
import { fetchGlobalSensorData } from '../services/iotService'; // Fetch from all farms

const GlobalSensorMonitor = () => {
  const [globalData, setGlobalData] = useState({ temperature: [], humidity: [] });

  useEffect(() => {
    const unsubscribe = fetchGlobalSensorData((data) => setGlobalData(data));
    return unsubscribe;
  }, []);

  const chartData = {
    labels: globalData.temperature.map((_, i) => `Farm ${i + 1}`),
    datasets: [
      {
        label: 'Avg Temperature (°C)',
        data: globalData.temperature,
        borderColor: 'rgba(255,99,132,1)',
      },
    ],
  };

  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <Typography variant="h4">Global Sensor Monitoring</Typography>
      </Grid>
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Line data={chartData} />
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default GlobalSensorMonitor;