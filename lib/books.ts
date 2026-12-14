"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

const books: {
  id: string;
  title: string;
  autor: string;
}[] = [];
export async function getbooks() {
  return books;
}

export async function getbook(id: string) {
  return books.find((book) => book.id === id);
}

export async function Creatbook(form: FormData) {
  books.push({
    id: crypto.randomUUID(),
    title: String(form.get("title")),
    autor: String(form.get("autor")),
  });
}

export async function ModifyBook(id: string) {}

export async function deleteTask(id: number) {
  books.splice(id, 1); // supprime 1 élément à la position id
  redirect((await headers()).get("referer") ?? "/");
}
