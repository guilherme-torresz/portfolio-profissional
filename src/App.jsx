    import "./App.css"
    import Header from "./components/Header/Header.jsx"
    import Sobre from "./components/Sobre/Sobre.jsx"
    import Inicio from "./components/Inicio/Inicio.jsx"
    import Projetos from "./components/Projetos/Projetos.jsx"
    import Contato from "./components/Contato/Contato.jsx"
    function App(){
        return(
            
            <div>
         
                <Header />
                <main>
                    <Inicio />
                    <Sobre />
                    <Projetos />
                    <Contato />
                </main>
            </div>
                )
        
    }
    export default App