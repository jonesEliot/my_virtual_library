"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { articlestable } from "@/db/schema";
import { eq } from 'drizzle-orm'




export async function getarticles() {
  return await db.select().from(articlestable)
}

export async function getarticle(id: string) {
    const [article] = await db.select({ title: articlestable.title, description: articlestable.description }).from(articlestable).where(eq(articlestable.id, id))
    return article;
}

export async function Createarticle(form: FormData) {
  await db.insert(articlestable).values({
    title: String(form.get('title')),
    description: String(form.get('description'))
  })
  redirect('/')
}

export async function ModifyArticle(id: string, title: string) {
    db.update(articlestable).set({ title }).where(eq(articlestable.id, id))
}

export async function DeleteArticle(id: string) {
  await db.delete(articlestable).where(eq(articlestable.id, id))
  redirect((await headers()).get('referer') ?? '/')
}
