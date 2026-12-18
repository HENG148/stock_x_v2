import { Request, Response } from "express";
import { sendSuccess } from "../../utils/response"
import { overviewService } from "./overview.service"

export const overviewController = {
  async get(_req: Request, res: Response) {
    sendSuccess(res, await overviewService.get());
  }
}