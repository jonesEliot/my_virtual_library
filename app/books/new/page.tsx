import { Creatbook } from "@/lib/books"
import Field from "@/components/Field"
import Button from "@/components/Button"

export default function Newbook(){
    return (
        <>
        <form action={Creatbook} className="flex gap-2 items-end">
            <ul>
                <Field label="Nouveau titre" name="title" required />
                <Field label="auteur" name="autor" required />
                <Button>add books</Button>
            </ul>
        </form>
        </>
    )
}