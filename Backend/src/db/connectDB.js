import mongoose from "mongoose";

export const connectDb = async () => {
  mongoose
    .connect(process.env.DB_URI)
    .then(() => console.log("Connected to mongo DB"))
    .catch((err) => console.log(err));
};
