import "../config/loadEnv.js";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { createInterface } from "node:readline";
import process from "node:process";
import AdminUser from "../models/AdminUser.js";

const prompt = createInterface({ input: process.stdin, output: process.stdout });
const ask = (label) => prompt.question(label);

function askPassword(label) {
  if (!process.stdin.isTTY || typeof process.stdin.setRawMode !== "function") {
    return Promise.reject(new Error("Run this command in an interactive terminal so the password can be masked."));
  }
  return new Promise((resolve, reject) => {
    process.stdout.write(label);
    let value = "";
    process.stdin.setRawMode(true);
    process.stdin.setEncoding("utf8");
    process.stdin.resume();
    const onData = (chunk) => {
      for (const character of chunk) {
        if (character === "\u0003") {
          process.stdin.off("data", onData);
          process.stdin.setRawMode(false);
          process.stdout.write("\n");
          reject(new Error("Admin creation cancelled."));
          return;
        }
        if (character === "\r" || character === "\n") {
          process.stdin.off("data", onData);
          process.stdin.setRawMode(false);
          process.stdout.write("\n");
          resolve(value);
          return;
        }
        if (character === "\u007f" || character === "\b") {
          if (value.length) {
            value = value.slice(0, -1);
            process.stdout.write("\b \b");
          }
        } else {
          value += character;
          process.stdout.write("*");
        }
      }
    };
    process.stdin.on("data", onData);
  });
}

try {
  if (!process.env.MONGODB_URI) throw new Error("Set MONGODB_URI in the project-root .env first.");
  await mongoose.connect(process.env.MONGODB_URI);
  const email = (await ask("Admin email: ")).trim().toLowerCase();
  if (!/^\S+@\S+\.\S+$/.test(email) || email.length > 254) throw new Error("Enter a valid email address.");
  const password = await askPassword("Admin password (12+ characters): ");
  if (password.length < 12 || password.length > 1024) throw new Error("Password must be between 12 and 1024 characters.");
  const existing = await AdminUser.exists({ email });
  if (existing) throw new Error("An admin with that email already exists.");
  const passwordHash = await bcrypt.hash(password, 12);
  await AdminUser.create({ email, passwordHash, active: true });
  console.log("Admin account created.");
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  prompt.close();
  if (mongoose.connection.readyState) await mongoose.disconnect();
}
