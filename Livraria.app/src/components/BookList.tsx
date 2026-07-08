import type { Book } from '../types/Book';
import { BookItem } from './BookItem';

type Livros = {
    livro: Book[]
    onDelete: (_id: string) => void;
    onUpdate: (_id: string) => void;
}
export const BookList = ({livro, onDelete, onUpdate} : Livros) =>{
    if(livro.length === 0)
        return <p>Nenhum livro encontrado!</p>
    return(
        <div className=' border border-cyan-600  rounded p-1 '>
            <h2 className='text-2xl font-semibold text-taupe-600 mb-2'>Livros:</h2>
            <div className='flex flex-col gap-2 p-2  md:flex-row  md:flex-wrap'>
                {
                    livro.map(item => (<BookItem key={item._id} livro={item} onDelete={onDelete} onUpdate={onUpdate} />))
                }
            </div>
        </div>
    )
}