import type { NextApiRequest, NextApiResponse } from "next";
import { managedSections } from "@/server/managed-sections";
import { postgresDb } from "@/server/postgres";
import { nextRequest } from "@/server/next-request";
export const config = { api: { bodyParser: false } };
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  return nextRequest(req, res, request => managedSections(request, { DB: postgresDb() }));
}
