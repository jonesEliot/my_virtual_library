import { notFound } from "next/navigation";
import { DeleteArticle, getarticle } from "@/lib/books";
import Button from "@/components/Button";
export const instant = false;

type editboolProps = {
  params: Promise<{ id: string }>;
};

export default async function editarticle(props: editboolProps) {
  const { id } = await props.params;
  const article = await getarticle(id);
  if (!article) notFound();
  return (<>
    <h1>
      {article.title} — {article.description}
    </h1>
    <form action={DeleteArticle.bind(null, id)}>
        <Button>
            supprimer
        </Button>    
    </form>
    </>
  );
}
