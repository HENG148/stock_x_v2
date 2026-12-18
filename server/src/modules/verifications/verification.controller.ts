import { Request, Response} from "express"
import { VerificationService } from "./verification.service";
import { SendCodeBody, VerifyCodeBody } from "./verification.validation";
import { sendSuccess } from "../../utils/response";
import { verificationService } from "./verification.module";

export const verificationController = (service: VerificationService) => ({
  async sendCode (req: Request, res: Response) {
    const { email } = req.validated?.body as SendCodeBody;
    const data = await verificationService.sendCode(email);
    sendSuccess(res, data, 202)
  },

  async verifyCode (req: Request, res: Response) {
    const { email, code } = req.validated?.body as VerifyCodeBody;
    const data = await verificationService.verifyCode(email, code);
    sendSuccess(res, data);
  }
})

export type VerificationController = ReturnType<typeof verificationController>;