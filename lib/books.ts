"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { articlestable } from "@/db/schema";
import { eq } from 'drizzle-orm'




export async function getbooks() {
  return await db.select().from(articlestable)
}

export async function getbook(id: string) {
    const [book] = await db.select({ title: articlestable.title, autor: articlestable.autor }).from(articlestable).where(eq(articlestable.id, id))
    return book;
}

export async function Creatbook(form: FormData) {
  await db.insert(articlestable).values({
    title: String(form.get('title')),
    autor: String(form.get('autor'))
  })
  redirect('/')
}

export async function ModifyBook(id: string, title: string) {
    db.update(articlestable).set({ title }).where(eq(articlestable.id, id))
}

export async function deleteBook(id: string) {
  await db.delete(articlestable).where(eq(articlestable.id, id))
  redirect((await headers()).get('referer') ?? '/')
}
