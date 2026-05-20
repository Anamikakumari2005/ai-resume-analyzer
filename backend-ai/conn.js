const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://anamikakumari200505_db_user:IHC9FvUotfzuzPt1@cluster0.o15rqvx.mongodb.net/?appName=Cluster0').then((res) => {
  console.log('Connected to MongoDB');
}).catch((err) => {
  console.error('Error connecting to MongoDB:', err);
});




