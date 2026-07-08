import type { Book } from './types/Book';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { BookList } from "./components/BookList";
import { BookForm } from './components/BookForm';


function App() {

  const API_URL = "https://crudcrud.com/api/44d02de87d3149ab9cbd506f0d04dcdd/livraria"

  const [livros, setLivros] = useState<Book[]>([]);

  const adicionarLivro = (dados: Book) =>{
    axios
    .post<Book>(API_URL, dados)
    .then(resposta => 
      setLivros(prev =>
         [...prev, resposta.data]))
  }

  useEffect(() =>{
    axios
    .get<Book[]>(API_URL)
    .then(response => setLivros(response.data))
  },[]);

  const removerLivro = (id: string) =>{
    axios
    .delete(`${API_URL}/${id}`)
    .then(()=>{
      setLivros(prev => 
        prev.filter(livro =>
           livro._id 
            !== id));
    })
    .catch((erro) => {
      console.error("Erro ao excluir o livro", erro)
    })
  }
  
  const alterarLida = (id: string) => {

    const livro = livros.find(l => l._id === id);

    if(!livro) return;

    const {_id, ...dados} = livro;

    const livroAtualizado = {
      ...dados,
      status: !livro.status
    }

    axios
    .put(`${API_URL}/${id}`, livroAtualizado)
    .then(() =>{
      setLivros(prev => 
        prev.map(livro => 
          livro._id === id 
            ? {...livro, status: !livro.status} 
              : livro))
    })
    .catch(() =>{
      window.alert("Erro ao alterar")
    })
    
  }



  return (

    <div className='  p-1'>
       <h1 className='text-center text-2xl font-bold text-taupe-600 p-2 mt-2'>Adicione livros à sua biblioteca</h1>
      <BookForm onSubmit={adicionarLivro}/>
      <BookList livro={livros}
      onDelete={removerLivro}
      onUpdate={alterarLida}
      />
    </div>
    
  )
}

export default App;
