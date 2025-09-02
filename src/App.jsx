import { useEffect, useState } from 'react'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'

function App() {

  const [conteudo, setConteudo] = useState(<>Carregando...</>)

  async function PegarConteudo() {
    //vai realizar o fetch para a api do Rick and Morty - usando Axios
    //GET = Buscar info, POST = Adicionar info, PUT = Alterar info, DELETE = Deleter info
    const requestOptions = {
      method: 'GET'
    }

    const response = await fetch(
      'https://rickandmortyapi.com/api/character',
        requestOptions
    )

    if(!response.ok){
      return []
    }

    // data = {info: {}, results: {}}
    const data = await response.json()

    return data.results
  }

  async function TransformaEmLista() {
    const todosPersonagens =  await PegarConteudo()

     return todosPersonagens.map(personagem => 
      <div className='card char' key={personagem.id}>
        <img src={personagem.image} alt={`foto de ${personagem.name}`} />
        <h2> {personagem.name} </h2>
        <div className='char-info'>
          <span><b>Especie: </b>{personagem.species}</span>
          <span><b>Gênero: </b>{personagem.gender}</span>
        </div>

        <div>
          <div className='lista-secundaria'>
              <b>Participações: </b>
            {/* desafio */}
          </div>
        </div>
      
        <h5><b>Status: </b>{personagem.status}</h5>

      </div>
    )
  }

  useEffect(() => {
     async function carregar() {
      setConteudo(
        await TransformaEmLista()
      )
    }
    carregar()
  }, [])

  return (
    <>
      <Header />
      <main>
        {/* Filtros */}
        <div className='lista-principal'>
          {conteudo}
        </div>
      </main>
      <Footer />
    </>
  )
}

export default App
