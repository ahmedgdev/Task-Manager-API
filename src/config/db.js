import mongoose from 'mongoose';

export const dbConnect = () => {
  const dbURI = process.env.DB_URI.replace(
    '<db_password>',
    process.env.DB_PASSWORD
  );
  mongoose
    .connect(dbURI)
    .then(() => {
      console.log(`connection successful✅`);
    })
    .catch((err) => {
      console.error('Database Error💥: ', err);
      process.exit(1); // exit with failure
    });
};
