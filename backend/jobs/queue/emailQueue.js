import {Queue} from 'bullmq'
import redisClient from '../../src/config/redisConfig.js'

export const emailQueue = new Queue('emailQueue', {
    connection:redisClient
})