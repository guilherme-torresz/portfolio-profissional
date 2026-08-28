
import './Contato.css'
import { FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa'
function Contato(){
    return(
        <section id="contato" className='contato'>
            <h1 className="contato-titulo">Contato</h1>
            <div>
            <p className='contato-texto'>Quer manter contato? Só me chamar nas minhas redes sociais 👇</p>
            </div>
            
            <div className="redes-sociais">
                <a href="https://www.linkedin.com/in/guilherme-torresz/" target="_blank" rel="noopener noreferrer">
                    <FaLinkedin className='icone-rede'></FaLinkedin>
                </a>
                <a href="https://github.com/guilherme-torresz" target='_blank' rel='noopener noreferrer'>
                    <FaGithub className='icone-rede'></FaGithub>
                </a>
                <a href='https://www.instagram.com/guitorresdev/' target='_blank' rel='noopener noreferrer'>
                    <FaInstagram className='icone-rede'></FaInstagram>
                </a>
            </div>
        </section>
    )
}

export default Contato