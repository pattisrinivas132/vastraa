import type { NextApiRequest, NextApiResponse } from "next";
import { managedProducts } from "@/server/managed-products";
import { postgresDb } from "@/server/postgres";
import { nextRequest } from "@/server/next-request";
export const config = { api: { bodyParser: false } };
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  return nextRequest(req, res, request => managedProducts(request, { DB: postgresDb() }));
}
