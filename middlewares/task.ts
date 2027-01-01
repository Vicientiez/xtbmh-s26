import {RequestHandler} from "express";
import {Error} from "../config/connections/response";
import {Get} from "./index.ts";
import Boxes from "../database/collections/boxes.ts";
import Task from "../database/collections/task.ts";

const checkImage: RequestHandler = (req, res, next) =>
{
    const { file } = req
    next(file ? null : Error.BlankFields('file'));
}

const DELETE = [...Get.Data.byID(Task)]
const BEFORE = [...Get.Data.byID(Boxes),  checkImage]
const AFTER = [...Get.Data.byID(Boxes), checkImage]

export default { BEFORE, AFTER, DELETE }
