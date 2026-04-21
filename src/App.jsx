/* imports necessários  */

import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Card from './components/Card.jsx';
import './App.css'

/* funcão principal app */

function App() {

  const imgdescricao = 'https://placehold.co/600x400';

  const mockProdutos = [
    { id: 1, nomeProduto: 'Televisão', preco: '2999,99', descricao: ' 55 polegadas 4K ', imagem: reactLogo },
    { id: 2, nomeProduto: 'Maquina de Lavar', preco: '999,99', descricao: 'Maquina de lavar 15kg', imagem: imgdescricao },
    { id: 3, nomeProduto: 'Notebook', preco: '3999,99', descricao: 'Notebook intel core i7 14 geração', imagem: imgdescricao }

  ];


  /* usar o set state para gerar novos produtos, começar com 3 fixos para simular 
  lembrar sempre do ID que precisa ser unico*/
  const [produtos, setNovosprodutos] = useState([
    { id: 1, nomeProduto: 'Televisão', preco: '2999,99', descricao: ' 55 polegadas 4K SmartTV', imagem: reactLogo },
    { id: 2, nomeProduto: 'Maquina de Lavar', preco: '999,99', descricao: 'Maquina de lavar 15kg', imagem: imgdescricao },
    { id: 3, nomeProduto: 'Notebook', preco: '3999,99', descricao: 'intel core i7 14 geração Tela Full HD', imagem: imgdescricao }

  ]);



  /*   useEffect( () = > {
  
      {mockProdutos.map(produto => setNovosprodutos([...produtos, nova]))}
  
    }, []); */





  /* adicionar novos produtos com use state */
  /*    logica para um novo produtos, com use StaticRange, começa em, '' para string ficar vazia */
  const [novoProduto, setNovoproduto] = useState('');
  const [novoPreco, setNovopreco] = useState('');
  const [novoDescricao, setNovadescricao] = useState('');

  /* função para ativar a lógica quando for enviado o for e faz o prevent default para evitar o compotamento padrão de atualizar a pagina 
  quando enviado o form, handlesubmit */

  const handleSubmit = (e) => {
    e.preventDefault();

    /* Se o campo estiver em branco, returna e nao renderiza */
    if (novoProduto.trim() === '' || novoPreco.trim() === '' || novoDescricao.trim() === '') return;

    /* função para atualizar o Id provisório, pega o tamanho do array.leght e diminui 1 pois começa do zero
    em seguida soma a variavel id + 1 */
    const novoId = produtos[produtos.length - 1].id + 1;


    /* atualiza os novos valores nos produtos  */
    const nova = {
      id: novoId,
      nomeProduto: novoProduto.trim(),
      preco: novoPreco.trim(),
      descricao: novoDescricao.trim(),
      imagem: imgdescricao,
    }

    /* seta os novos produtos , pega o array antigo e adiciona os novos valores */
    setNovosprodutos([...produtos, nova]);

    /* logica para deixar o campo em branco dos objetos */
    setNovoproduto('');
    setNovopreco('');
    setNovadescricao('');


    console.log(produtos);



  }

  console.log(produtos)




  return (

    <main>

      <h1>Novos Produtos </h1>


      <form onSubmit={handleSubmit} >

        <input type="text" placeholder="Nome do produto"
          value={novoProduto}
          onChange={(e) => setNovoproduto(e.target.value)}
        />

        <input type="number" placeholder="Preço"
          value={novoPreco}
          onChange={(e) => setNovopreco(e.target.value)}
        />

        <input type="text" placeholder="Descrição"
          value={novoDescricao}
          onChange={(e) => setNovadescricao(e.target.value)}
        />

        <button type="submit" >Adicionar</button>
      </form>


      <div className='card'>

        {produtos.map(produto => <Card key={produto.id} nomeProduto={produto.nomeProduto} preco={produto.preco} descricao={produto.descricao} imagem={produto.imgdescricao} />)}

      </div>


    </main>
  );
}

export default App
