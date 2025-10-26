// import { initializeApp } from 'firebase/app';
// import { getAuth } from 'firebase/auth';
// import { getDatabase, ref, onValue, set, push } from 'firebase/database';
// import { getFirestore, collection, getDocs, doc, updateDoc } from 'firebase/firestore';

// // Firebase Config (Replace with your actual config)
// const firebaseConfig = {
//   apiKey: "YOUR_API_KEY",
//   authDomain: "YOUR_PROJECT.firebaseapp.com",
//   databaseURL: "https://YOUR_PROJECT.firebaseio.com",
//   projectId: "YOUR_PROJECT",
//   storageBucket: "YOUR_PROJECT.appspot.com",
//   messagingSenderId: "YOUR_SENDER_ID",
//   appId: "YOUR_APP_ID"
// };

// const app = initializeApp(firebaseConfig);
// export const auth = getAuth(app);
// export const db = getDatabase(app);
// export const firestore = getFirestore(app);

// // Example functions for data fetching
// export const fetchSensorData = (callback) => {
//   const sensorRef = ref(db, 'sensors');
//   onValue(sensorRef, (snapshot) => {
//     callback(snapshot.val() || {});
//   });
//   return () => {}; // Cleanup
// };

// export const fetchGlobalSensorData = (callback) => {
//   const globalRef = ref(db, 'globalSensors');
//   onValue(globalRef, (snapshot) => {
//     callback(snapshot.val() || {});
//   });
//   return () => {};
// };

// export const fetchProducts = async () => {
//   const productsRef = collection(firestore, 'products');
//   const snapshot = await getDocs(productsRef);
//   return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
// };

// export const fetchAllProducts = async () => {
//   return await fetchProducts(); // Same for admin
// };

// export const fetchAllUsers = async () => {
//   const usersRef = collection(firestore, 'users');
//   const snapshot = await getDocs(usersRef);
//   return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
// };

// export const fetchSystemStats = async () => {
//   // Placeholder: Fetch aggregated stats
//   return { totalUsers: 100, activeSensors: 50, totalProducts: 200 };
// };

// export const fetchAnalyticsData = async () => {
//   // Placeholder: Fetch analytics
//   return { waterUsage: [100, 150, 120], energyUsage: [50, 70, 60] };
// };

// export const approveUser = async (userId) => {
//   const userRef = doc(firestore, 'users', userId);
//   await updateDoc(userRef, { status: 'approved' });
// };

// export const flagProduct = async (productId) => {
//   const productRef = doc(firestore, 'products', productId);
//   await updateDoc(productRef, { flagged: true });
// };

// Mock Firebase service for local testing

export const auth = {
  // Mock auth functions
  createUserWithEmailAndPassword: async (auth, email, password) => {
    console.log("Signup called", email);
    return { user: { uid: "dummy-uid", email } };
  },
  signInWithEmailAndPassword: async (auth, email, password) => {
    console.log("Login called", email);
    return { user: { uid: "dummy-uid", email } };
  }
};

export const firestore = {
  // Mock Firestore functions
  doc: (db, collection, id) => ({ collection, id }),
  setDoc: async (docRef, data) => {
    console.log("Firestore setDoc called", docRef, data);
  }
};

// Optional: mock fetching functions for AdminDashboard, sensors, marketplace, etc.
export const fetchSystemStats = async () => {
  return {
    totalUsers: 10,
    totalFarmers: 5,
    totalCustomers: 5
  };
};
