import { Request, Response} from "express"
import { VerificationService } from "./verification.service";
import { sendCodeBodySchema, verifyCodeBodySchema } from "./verification.validation";

export function verificationController(service: VerificationService) {
  return {
    sendCode: async (req: Request, res: Response): Promise<void> => {
      const { email } = sendCodeBodySchema.parse(req.body);
      res.status(202).json(await service.sendCode(email));
    },

    verifyCode: async (req: Request, res: Response): Promise<void> => {
      const { email, code } = verifyCodeBodySchema.parse(req.body);
      res.status(200).json(await service.verifyCode(email, code));
    }
  }
}

export type VerificationController = ReturnType<typeof verificationController>;