import './Projetos.css'
import Projeto1 from '../../assets/images/projeto1.png'
import Projeto2 from '../../assets/images/projeto2.png'
import Projeto3 from '../../assets/images/projeto3.png'
function Projetos(){
    return(
        <section id="projetos" className='projetos'>
            <h2 className="titulo-meus-projetos">Meus projetos</h2>
            <div className="projetos-box">

                <div className="projetos-card">
                <a href="https://github.com/guilherme-torresz/sistema-cadastro-clientes" target='_blank' rel='noopener noreferrer'>
                   <img src={Projeto1} alt='Projeto 1' className='projetos-imagens'/>
                   <div className='box-descricao-projetos'>
                        <h2 className='titulo-projeto'>Cadastro de clientes</h2>
                        <p className='paragrafo-proketo'>Sistema de cadastro de clientes feito em C, rodando no terminal. Permite ao usuário adicionar nome e informações de contato, bem como editar, excluir e listar clientes em tempo real.</p>
                    </div>
                </a>
                </div>

                <div className="projetos-card">
                    <a href='https://github.com/guilherme-torresz/to-do-list' target='_blank' rel='noopener noreferrer'>
                    <img src={Projeto2} alt='Projeto 2' className='projetos-imagens'/>
                    <div className='box-descricao-projetos'>
                        <h2 className='titulo-projeto'>Lista de tarefas</h2>
                        <p className='paragrafo-projeto'>Site para listagem de tarefas, feito com HTML, JavaScript e CSS. Permite ao usuário listar suas tarefas pendentes, marcar como feitas e deletá-las.</p>
                    </div>
                    </a>
                </div>

                <div className="projetos-card">
                    <a href='https://mangabox.onrender.com/#/Login' target='_blank' rel='noopener noreferrer'>
                    </a>
                    <img src={Projeto3} alt='Projeto 3'className='projetos-imagens'/>
                    <div className='titulo-projeto'>
                        <h2>Mangabox - Estante virtual</h2>
                        <p className='projeto-paragrafo'>MangaBox é uma aplicação web full stack desenvolvida para leitores de mangás organizarem sua estante digital, explorarem novos títulos e registrarem avaliações. O projeto conta com autenticação de usuários, integração com a API do AniList e gerenciamento de dados, utilizando React, Node.js, Express e PostgreSQL.
                        </p>
                    </div>

                </div>
            </div>

        </section>
    )
}

export default Projetos