import { notFound } from "next/navigation";
import { getbook } from "@/lib/books";
export const instant = false;

type editboolProps = {
  params: Promise<{ id: string }>;
};

export default async function editbook(props: editboolProps) {
  const { id } = await props.params;
  const book = await getbook(id);
  if (!book) notFound();
  return (
    <h1>
      {book.title} — {book.autor}
    </h1>
  );
}
