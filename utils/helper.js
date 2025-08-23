import { nanoid } from 'nanoid'


exports.generateNanoId = (length)=>{
    return nanoid(length)
}