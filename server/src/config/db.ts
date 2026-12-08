import mongoose from "mongoose";

let connecting: Promise<typeof mongoose> | null = null;

// Reuses the open connection; concurrent requests share one attempt.
export const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return;

  connecting ??= mongoose
    .connect(process.env.MONGO_URI!, { serverSelectionTimeoutMS: 5000 })
    .finally(() => {
      connecting = null;
    });

  await connecting;
};
