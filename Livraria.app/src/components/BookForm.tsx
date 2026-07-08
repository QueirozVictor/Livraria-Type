import { useState } from 'react';
import type {Book} from '../types/Book'
import type { SubmitEvent } from 'react';


type SubmitBook = {
    onSubmit: (livro: Book) => void;
}

export const BookForm = ({onSubmit} : SubmitBook) =>{
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [cover, setCover] = useState('');

    const enviar = (e: SubmitEvent) =>{
        e.preventDefault();

        if(!title || !author || !cover) return;

        onSubmit({title, author, cover, status: false});

        setTitle('');
        setAuthor('');
        setCover('');

    }

    return(
        <form 
        onSubmit={enviar}
        className='flex gap-2 items-center justify-between p-2'
        >
            <div className='flex flex-col justify-between  gap-2 h-20 w-1/2 '>
                <input
                type="text"
                placeholder='Titulo'
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className='border border-cyan-600 rounded p-1 text-taupe-600 w-40 md:w-auto'
                 />
                <input
                type="text"
                placeholder='Autor'
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className='border border-cyan-600 rounded p-1 text-taupe-600 w-40 md:w-auto'
                 />
               
            </div>

            <div className='flex flex-col justify-between h-20 w-1/2 '>
                 <input
                type="url"
                placeholder='URL da capa do Livro'
                value={cover}
                onChange={(e) => setCover(e.target.value)}
                className='border border-cyan-600 rounded p-1 text-taupe-600'
                />
                <button type='submit'
                    className='border border-cyan-600 rounded  p-1 bg-linear-to-r from-cyan-300 to-cyan-600 text-white'
                >Adicionar</button>
            </div>
        </form>
    )
}