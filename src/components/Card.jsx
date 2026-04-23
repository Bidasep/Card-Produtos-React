import './Card.css'
import reactLogo from '../assets/react.svg';

/* Campos obrigatórios: nome do produto, preço e descrição. */


function Card({nomeProduto,preco,descricao, imagem}) {

    return (

      <div className='Container' >
        <div><img src={imagem} alt={nomeProduto} srcset="" /></div>
        <p>{nomeProduto}</p>
        <p>{descricao}</p>
        <p>R${preco}</p>
      </div>
    )

}

export default Card