const redisConnection = (() => ({
  connection: {
    port: Number(process.env.REDIS_PORT),
    //   username: process.env.REDIS_USERNAME,
    //   password: process.env.REDIS_PASSWORD,
    //   host: process.env.REDIS_HOST,
  },
}))();

module.exports = redisConnection;
