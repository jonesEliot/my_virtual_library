import Link from "next/link"

export default function NavBar(){
    return (
        <>
        <nav className="bg-amber-700 gap-12  flex " >
            <Link href='/' className="w-32 bg-amber-400 text-center p-4 m-4 rounded-md hover:bg-amber-200">
                Library
            </Link>
            
            <Link href='/books/new' className="w-32 bg-amber-400 text-center p-4 m-4 rounded-md  hover:bg-amber-200">
                add new book
            </Link>            
        </nav>
        </>
    )
}