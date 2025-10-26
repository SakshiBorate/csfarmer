import { db } from './firebase'; // Firebase config

export const fetchSensorData = (callback) => {
  const ref = db.ref('sensors'); // Assuming Firebase Realtime DB
  ref.on('value', (snapshot) => {
    callback(snapshot.val());
  });
  return () => ref.off(); // Unsubscribe
};