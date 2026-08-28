import Perfil from "../../assets/images/imagem_foto.png"
import "./Inicio.css"
function Inicio(){
    return(
        <section id="inicio" className="inicio">
            <div className="cabecalho">

                <img src={Perfil} alt="perfil" className="Perfil"/>
                <h1 className="inicio-titulo">Guilherme Torres Correa</h1>
                <h2 className="inicio-subtitulo">Portfólio profissional</h2>
                <p className="inicio-descricao">Estudando de Análise e Desenvolvimento de Sistemas, aspirante a dev full-stack.</p>
            </div>
           
        </section>
    )
}

export default Inicio