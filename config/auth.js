import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import mongoose from "mongoose";

export function createAuth() {
  const db = mongoose.connection.getClient().db(); 

  return betterAuth({
    database: mongodbAdapter(db),
    emailAndPassword: {
      enabled: true,
    },
    user: {
      additionalFields: {
        role: {
          type: "string",
          defaultValue: "member",
          required: true,
        },
      },
    },
    trustedOrigins: ["http://localhost:5173", "http://localhost:5000"]
  });
}
