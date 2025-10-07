import styled from 'styled-components'
import { livros } from './DadosUltimosLancamentos'
import { Titulo } from '../Titulo'
import imagemLivro from '../../imagens/livro2.png'
import CardRecomenda from '../CardRecomenda'

const DadosUltimosLancamentosContainer = styled.section`
  background-color: #EBECEE;
  padding-bottom: 20px;
  display: flex;
  flex-direction: column;
`

const NovosLivrosContainer = styled.div`
  margin-top: 30px;
  display: flex;
  width: 100%;
  justify-content: center;
  cursor: pointer;
`

function UltimosLancamentos() {
  return (
    <DadosUltimosLancamentosContainer>
      <Titulo
        cor='#EB9B00'
        tamanhoFonte='36px'
      >
        ÚLTIMOS LANÇAMENTOS
      </Titulo>
      <NovosLivrosContainer>
        {livros.map(livro => (
          <img src={livro.src} alt='' />
        ))}
      </NovosLivrosContainer>
      <CardRecomenda
        titulo="Talvez você se interesse por"
        subtitulo="Angular 11"
        descricao="Construindo uma aplicação com a plataforma google"
        img={imagemLivro}
      />
    </DadosUltimosLancamentosContainer>
  )
}

export default UltimosLancamentos
