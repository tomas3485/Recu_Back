import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import { getDB } from "./db/db";
import { ObjectId } from "mongodb";
import {COLLECTION_ENTRENADORES } from "./utils";

dotenv.config();

const SECRET = process.env.SECRET;

type TokenPayload = {
  userId: string;
};

export const signToken = (userId: string) =>
  jwt.sign({ userId }, SECRET!, { expiresIn: "1h" });

export const verifyToken = (token: string): TokenPayload | null => {
  try {
    if (!SECRET)
      throw new Error("SECRET is not defined in environment variables");
    return jwt.verify(token, SECRET) as TokenPayload;
  } catch (err) {
    return null;
  }
};

export const getUserFromToken = async (token: string) => {
  const payload = verifyToken(token);
  if (!payload) return null;
  const db = getDB();
  const data = await db.collection(COLLECTION_ENTRENADORES).findOne({
    _id: new ObjectId(payload.userId),
  });
  return data;
};