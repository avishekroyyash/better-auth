import dns from 'node:dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);
import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";

//mongodb connect 
const client = new MongoClient(process.env.YASH_DB);
const db = client.db("yashDB");

export const auth = betterAuth({
      emailAndPassword: { 
    enabled: true, 
    //  requireEmailVerification: false,
  }, 
 database: mongodbAdapter(db, {
    client,
  }),
});

// import { betterAuth } from "better-auth";
// import { MongoClient } from "mongodb";
// import { mongodbAdapter } from "better-auth/adapters/mongodb";
// import dns from "node:dns";
// dns.setServers(["8.8.8.8", "8.8.4.4"]);

// const client = new MongoClient(process.env.YASH_DB);
// const db = client.db("b13_module_45");

// export const auth = betterAuth({
//   // Enabling email and password authentication
//   emailAndPassword: {
//     enabled: true,
//     requireEmailVerification: false, // Set to true in production for better security
//   },

//   // Database adapter
//   database: mongodbAdapter(db, {
//     client,
//   }),
// });