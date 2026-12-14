'use server'

import { randomUUID } from "crypto";

const books:{
    id:string;
    title:string;
    autor:string;
}[]=[]
export async function getbooks () {
    return books
}

export async function getbook(id:string){
    return books.find(book => book.id === id)
}

export async function Creatbook(form: FormData){
    books.push({
        id: crypto.randomUUID(),
        title: String(form.get('title')),
        autor: String(form.get('autor'))


    })
}
