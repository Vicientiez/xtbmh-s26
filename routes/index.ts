import express, {RequestHandler} from 'express'
import version from '../config/version'
import middleware from '../middlewares/task'
import Storage from "../database/main/storage";
import {DataHandler} from "../middlewares";
import Task from "../database/collections/task";
import Boxes from "../database/collections/boxes.ts";
import { Success } from "../config/connections/response";

const router = express.Router()

const GET: RequestHandler = async (_, res) =>
{
  res.render('index', { version })
}

const BEFORE: DataHandler<Boxes> = async (req, res) =>
{
  const { file } = req
  const { data } = res.locals

  const task = new Task({ box: data.id, step: 'before' })

  if (file)
  {
    const storage = new Storage(file, 'boxes')
    task.image = await storage.save() || ''
  }

  await task.save()

  res.json(Success.Add)
}
const AFTER: RequestHandler = async (req, res) =>
{
  const { file } = req
  const { data } = res.locals

  const task = new Task({ box: data.id, step: 'after' })

  if (file)
  {
    const storage = new Storage(file, 'boxes')
    task.image = await storage.save() || ''
  }

  await task.save()

  res.json(Success.Add)}

router.post('/before/:id', ...middleware.BEFORE, BEFORE)
router.post('/after/:id', ...middleware.AFTER, AFTER)
router.get('/', GET)

export default router