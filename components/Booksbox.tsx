import { type ReactNode } from "react";

type BooksBoxProps = {
  title: string;
  auteur: string;
  children?: ReactNode;
};

export default function Booksbox(Props: BooksBoxProps) {
  return (
    <>
      <div className="w-32 bg-amber-400 text-center pading m-4 rounded-md">
        <h1>{Props.title}</h1>
        <h2>{Props.auteur}</h2>
        {Props.children}
      </div>
    </>
  );
}
