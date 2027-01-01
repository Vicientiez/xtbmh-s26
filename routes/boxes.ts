import express, { RequestHandler } from 'express'
import Boxes from '../database/collections/boxes'
import Task from '../database/collections/task'

import { DataHandler } from "../middlewares"
import middleware from '../middlewares/boxes'

const router = express.Router()

const ALL: RequestHandler = async (_, res) =>
{
    const boxes = await Boxes.find()
    res.json(boxes)
}

const ONE: DataHandler<Boxes> = async (_, res) =>
{
    const box = res.locals.data
    const task = await Task.find({ filter: { box: box.id } })
    res.json({ ...box, task })
}


const POST: DataHandler<Boxes> = async (req, res) =>
{
    const { name } = res.locals.body
    const user = new Boxes({ name })
    await user.save()
    res.json(user)
}

const PATCH: DataHandler<Boxes> = async (req, res) =>
{
    const box = res.locals.data
    const { name } = res.locals.body

    box.name = name
    await box.save()
    res.json(box)
}

const DELETE: DataHandler<Boxes> = async (_, res) =>
{
    const user = res.locals.data
    await user.delete()
    res.json(await Boxes.find())
}


router.get('/', ALL)
router.get('/:id', ...middleware.ONE, ONE)
router.post('/', POST)
router.patch('/:id', ...middleware.PATCH, PATCH)
router.delete('/:id', ...middleware.DELETE, DELETE)

export default router
