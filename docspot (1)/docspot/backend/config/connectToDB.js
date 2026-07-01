const mongoose = require('mongoose');

const connectToDB = async () => {
  const uri = process.env.MONGO_DB || 'mongodb://localhost:27017/docspot';

  if (!process.env.MONGO_DB) {
    console.warn(
      'Warning: MONGO_DB is not set. Falling back to mongodb://localhost:27017/docspot. ' +
        'Create a .env file with MONGO_DB set to your connection string for production.'
    );
  }

  try {
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');
  } catch (err) {
    throw new Error(`Could not connect to MongoDB: ${err}`);
  }
};

module.exports = connectToDB;
