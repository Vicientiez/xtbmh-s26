import Database, {DatabaseType} from '../main'

export interface BoxesType extends DatabaseType
{
    box: string
    image?: string
    step: 'before' | 'after'
}

class Task extends Database
{
    protected static override readonly directory = 'task'
    protected override readonly collection: string = 'task'

    public box: string
    public image: string
    public step: string

    protected override get data(): Record<string, unknown>
    {
        const box = this.box
        const image = this.image
        const step = this.step

        return { box, image, step }
    }

    public override toJSON()
    {
        return { id: this.id, box: this.box, image: this.image, step: this.step, createTime: this.createTime.getTime(), updateTime: this.updateTime.getTime() }
    }

    public constructor({ _id, createTime, updateTime, box, image, step } : BoxesType)
    {
        super({ id: _id, createTime, updateTime })
        this.box = box
        this.image = image || ''
        this.step = step
    }
}

export default Task
