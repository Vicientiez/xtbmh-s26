import { DataHandler, Get } from "./";
import Boxes from "../database/collections/boxes";

const ONE: DataHandler<Boxes>[] = [...Get.Data.byID(Boxes)]
const PATCH: DataHandler<Boxes>[] = [...Get.Data.byID(Boxes)]
const DELETE: DataHandler<Boxes>[] = [...Get.Data.byID(Boxes)]

export default { ONE, PATCH, DELETE }