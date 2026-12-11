import { Request, Response } from "express";
import Errors, { HttpCode } from "../libs/Errors";
import { T } from "../libs/types/common";
import PartnerService from "../models/Partner.service";

const partnerService = new PartnerService();
const partnerController: T = {};
/** SPA  ⬇️ **/
partnerController.createRequest = async (req: Request, res: Response) => {
  try {
    console.log("createRequest");
    await partnerService.createRequest(req.body ?? {});
    res.status(HttpCode.CREATED).json({ data: true });
  } catch (err) {
    console.log("Error, createRequest:", err);
    if (err instanceof Errors) res.status(err.code).json(err);
    else res.status(Errors.standard.code).json(Errors.standard);
  }
};
/** SSR ⬇️ **/
partnerController.getRequests = async (req: Request, res: Response) => {
  try {
    console.log("getRequests");
    const requests = await partnerService.getRequests();
    res.render("partners", { requests });
  } catch (err) {
    console.log("Error, getRequests:", err);
    if (err instanceof Errors) res.status(err.code).json(err);
    else res.status(Errors.standard.code).json(Errors.standard);
  }
};
partnerController.updateRequest = async (req: Request, res: Response) => {
  try {
    console.log("updateRequest");
    const result = await partnerService.updateRequest(req.body);
    res.status(HttpCode.OK).json({ data: result });
  } catch (err) {
    console.log("Error, updateRequest:", err);
    if (err instanceof Errors) res.status(err.code).json(err);
    else res.status(Errors.standard.code).json(Errors.standard);
  }
};
export default partnerController;
