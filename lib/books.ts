"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { bookstable } from "@/db/schema";
import { eq } from 'drizzle-orm'




export async function getbooks() {
  return await db.select().from(bookstable)
}

export async function getbook(id: string) {
    const [book] = await db.select({ title: bookstable.title, autor: bookstable.autor }).from(bookstable).where(eq(bookstable.id, id))
    return book;
}

export async function Creatbook(form: FormData) {
  await db.insert(bookstable).values({
    title: String(form.get('title')),
    autor: String(form.get('autor'))
  })
  redirect('/')
}

export async function ModifyBook(id: string, title: string) {
    db.update(bookstable).set({ title }).where(eq(bookstable.id, id))
}

export async function deleteBook(id: string) {
  await db.delete(bookstable).where(eq(bookstable.id, id))
  redirect((await headers()).get('referer') ?? '/')
}
