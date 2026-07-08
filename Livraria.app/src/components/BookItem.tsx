import type { Book } from "../types/Book"
import styles from './BookItem.module.css'

type BookItemProps = {
    livro: Book
    onDelete: (_id: string) => void;
    onUpdate: (_id: string) => void;
}



export const BookItem = ({livro, onDelete, onUpdate} : BookItemProps) =>{

    return(
        <div className="flex  gap-2 justify-between p-1 border border-cyan-900 rounded md:w-90">
            <img 
            src={livro.cover} 
            alt={livro.title}
            className="max-w-1/2 m-auto max-h-60"
            />
            <div className="flex flex-col justify-between w-1/2">
                <div>
                    <label className="text-taupe-600">Titulo:</label>
                    <h1 className="text-xl mb-5">{livro.title}</h1>
                    <label className="text-taupe-600">Autor:</label>
                    <p className="text-lg">{livro.author}</p>
                    <p className={`flex gap-2 mt-5 italic ${livro.status ? styles.lida : ''}`}>
                        <input
                        type="checkbox"
                        checked={livro.status}
                        onChange={() => onUpdate(livro._id!)}
                        className={styles.check}
                        />
                        {livro.status ? "Lido" : "Não Lido"}
                     </p>
                </div>
                <button onClick={() => {
                    if( livro._id){
                        onDelete(livro._id)
                    }
                }}
                className="bg-linear-to-r from-red-400 to-red-600 border-none rounded text-white p-1"
                >Excluir</button>
            </div> 

        </div>
    )
}