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
  return await db.select().from(bookstable).where(eq(bookstable.id, id))
}

export async function Creatbook(form: FormData) {
  await db.insert(bookstable).values({
    title: String(form.get('title')),
    autor: String(form.get('autor'))
  })
}

export async function ModifyBook(id: string) {}

export async function deleteTask(id: string) {
  await db.delete(bookstable).where(eq(bookstable.id, id))
  redirect((await headers()).get('referer') ?? '/')
}
