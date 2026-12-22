import type { NextApiRequest, NextApiResponse } from "next";
import { managedSections } from "@/server/managed-sections";
import { postgresDb } from "@/server/postgres";
import { nextRequest } from "@/server/next-request";
export const config = { api: { bodyParser: false } };
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  return nextRequest(req, res, request => managedSections(request, { DB: postgresDb(), ADMIN_PASSWORD: process.env.ADMIN_PASSWORD, ADMIN_SESSION_SECRET: process.env.ADMIN_SESSION_SECRET, CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET }));
}
