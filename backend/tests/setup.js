const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongoServer;

beforeAll(async () => {
  try {
    // Close existing connections if any
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }

    mongoServer = await MongoMemoryServer.create();
    const mongoUri = mongoServer.getUri();

    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
  } catch (error) {
    // If connection already exists with correct URI, continue
    if (error.message.includes('different connection strings')) {
      console.log('Using existing mongo connection for tests');
    } else {
      throw error;
    }
  }
}, 60000); // 60 second timeout

afterAll(async () => {
  try {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.connection.dropDatabase();
      await mongoose.connection.close();
    }
    if (mongoServer) {
      await mongoServer.stop();
    }
  } catch (error) {
    console.error('Error during test cleanup:', error);
  }
}, 60000);

afterEach(async () => {
  try {
    // Clear all collections except system collections
    const collections = mongoose.connection.collections;
    for (const key in collections) {
      const collection = collections[key];
      // Skip system collections
      if (key.startsWith('system.')) continue;
      await collection.deleteMany();
    }
  } catch (error) {
    console.error('Error clearing collections:', error);
  }
});
