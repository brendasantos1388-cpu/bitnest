import type { Request, Response } from "express";
import { createApp } from "../server/app";

let app: any = null;

export default async function handler(req: Request, res: Response) {
  if (!app) {
    const { app: expressApp } = await createApp();
    app = expressApp;
  }
  
  return app(req, res);
}