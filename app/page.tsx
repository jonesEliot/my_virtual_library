import Image from "next/image";
import Booksbox from "@/components/Booksbox";
import { getbooks } from "@/lib/books";
import NavBar from "@/components/NavBar";
import Link from "next/link";

export default async function Home() {
  const books = await getbooks()
  return (
    
    
    <div>
      <ul>
      {books.map(books =>(
        <li key={books.id}>
          <Booksbox title={books.title} auteur={books.autor}>
          <Link href={`/books/${books.id}`}>
            view
          </Link>
          </Booksbox>
        </li>
        
         ))}    
      </ul>
    </div>
    
    
  )

}
