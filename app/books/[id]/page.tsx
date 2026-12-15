import { notFound } from "next/navigation";
import { deleteBook, getbook } from "@/lib/books";
import Button from "@/components/Button";
export const instant = false;

type editboolProps = {
  params: Promise<{ id: string }>;
};

export default async function editbook(props: editboolProps) {
  const { id } = await props.params;
  const book = await getbook(id);
  if (!book) notFound();
  return (<>
    <h1>
      {book.title} — {book.autor}
    </h1>
    <form action={deleteBook.bind(null, id)}>
        <Button>
            supprimer
        </Button>    
    </form>
    </>
  );
}
