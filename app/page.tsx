import Booksbox from "@/components/Booksbox";
import { getarticles } from "@/lib/books";
import Link from "next/link";
export const instant = false;

export default async function Home() {
  const articles = await getarticles();
  return (
    <div>
      <ul>
        {articles.map((articles) => (
          <li key={articles.id}>
            <Booksbox title={articles.title} auteur={articles.description}>
              <Link href={`/books/${articles.id}`}>view</Link>
            </Booksbox>
          </li>
        ))}
      </ul>
    </div>
  );
}
