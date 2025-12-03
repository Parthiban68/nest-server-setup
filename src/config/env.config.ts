export default () => ({
  database: {
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || "5432"),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    dbname: process.env.DB_DATABASE,
  },
  mail: {
    user: process.env.EMAIL,
    pass: process.env.PASSWORD,
  },
});
