import { none, NotFound, Optional, TNotFound } from "../optional/optional";

const Types = {
    Top: 'Top',
    Bottom: 'Bottom',
    None: 'None',
    Some: 'Some',
    Number: 'Number',
    String: 'String',
    Boolean: 'Boolean',
    Collection: 'Collection',
    Object: 'Object',
    Function: 'Function',
    Optional: 'Optional'
} as const;
type Types = (typeof Types)[keyof typeof Types];

export class Top<T> {
    private readonly value : T;
    private readonly type : Types;
    constructor(value : T, type : Types = Types.Top)
    {
        this.value = value;
        this.type = type;
    }
}
