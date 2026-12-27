import {join} from 'node:path'
const   options={name:"taskforge",paths:[ 'src','test' ]
  }
export function  folder( base:string ){
return join( base,options.name )}
