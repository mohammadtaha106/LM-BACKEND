import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";


export const auth = betterAuth({
     database: mongodbAdapter(process.env.MONGO_URI),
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
});
