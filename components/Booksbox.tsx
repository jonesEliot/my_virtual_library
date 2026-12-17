import { type ReactNode } from "react";

type ArticlesBoxProps = {
  title: string;
  description: string;
  children?: ReactNode;
};

export default function Articlebox(Props: ArticlesBoxProps) {
  return (
    <>
      <div className="w-32 bg-amber-400 text-center pading m-4 rounded-md">
        <h1>{Props.title}</h1>
        <h2>{Props.description}</h2>
        {Props.children}
      </div>
    </>
  );
}
