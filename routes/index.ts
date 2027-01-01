import express, {RequestHandler} from 'express'
import version from '../config/version'
import middleware from '../middlewares/task'
import Storage, {FileType} from "../database/main/storage";
import {DataHandler} from "../middlewares";
import Task from "../database/collections/task";
import Boxes from "../database/collections/boxes.ts";
import {Error, Success} from "../config/connections/response";
import {bucket} from "../database/main/connect.ts";
import {ObjectId} from "mongodb";
import task from "../middlewares/task";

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

  res.json(Success.Add)
}

const DOWNLOAD: DataHandler = async (req, res, next) =>
{
  const file = await bucket(FileType.Image, 'boxes').find({ _id: new ObjectId(req.params.id) }).next()

  if (!file) next(Error.NotFound({ file: req.params.id }))
  else
  {
    res.setHeader('Content-Type', file.metadata?.contentType ?? 'application/octet-stream')
    res.setHeader(
        'Content-Disposition',
        `attachment; filename="${ file.filename }"`
    )

    bucket(FileType.Image, 'boxes')
        .openDownloadStream(file._id)
        .pipe(res)
  }
}
const DELETE: DataHandler<Task> = async (req, res, next) =>
{
  const { data } = res.locals
  await data.delete()
  res.json(Success.Delete)

  // const file = await bucket(FileType.Image, 'boxes').find({ _id: new ObjectId(req.params.id) }).next()
  //
  // if (!file) next(Error.NotFound({ file: req.params.id }))
  // else
  // {
  //   res.setHeader('Content-Type', file.metadata?.contentType ?? 'application/octet-stream')
  //   res.setHeader(
  //       'Content-Disposition',
  //       `attachment; filename="${ file.filename }"`
  //   )
  //
  //   bucket(FileType.Image, 'boxes')
  //       .openDownloadStream(file._id)
  //       .pipe(res)
  // }
}

router.put('/task/:id', DOWNLOAD)
router.delete('/task/:id', ...middleware.DELETE, DELETE)

router.post('/before/:id', ...middleware.BEFORE, BEFORE)
router.post('/after/:id', ...middleware.AFTER, AFTER)
router.get('/', GET)

export default router