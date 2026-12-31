import Database, {DatabaseType} from '../main'

export interface BoxesType extends DatabaseType
{
    name: string
}

class Boxes extends Database
{
    protected static override readonly directory = 'boxes'
    protected override readonly collection: string = 'boxes'

    public name: string

    protected override get data(): Record<string, unknown>
    {
        const name = this.name
        return { name }
    }

    public override toJSON()
    {
        return { id: this.id, name: this.name, createTime: this.createTime.getTime(), updateTime: this.updateTime.getTime() }
    }

    public constructor({ _id, createTime, updateTime, name } : BoxesType)
    {
        super({ id: _id, createTime, updateTime })
        this.name = name || _id || ''
    }
}

export default Boxes
