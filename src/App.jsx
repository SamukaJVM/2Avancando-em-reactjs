import './App.css'
import city from "./assets/city.jpg";

function App() {

  return (
    <>
      <div className="App">
        <h1>Avançando em React</h1>
        {/* Imagem em public */}
        <div>
          <img src="/img1.jpg" alt="Logo React" />
          {/* Imagem em <source />assets */}
          <img src={city} alt="Cidade" />
        </div>
      </div>
    </>
  )
}

export default App
