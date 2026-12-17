import Articlebox from "@/components/Booksbox";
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
            <Articlebox title={articles.title} description={articles.description}>
              <Link href={`/books/${articles.id}`}>view</Link>
            </Articlebox>
          </li>
        ))}
      </ul>
    </div>
  );
}
