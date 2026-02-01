import Redis from 'ioredis';

const redisClient = new Redis('redis://localhost:6379', {
    maxRetriesPerRequest: null, 
});

redisClient.on('error', (err) => {
    console.error("Redis error", err.message);
});

export default redisClient;