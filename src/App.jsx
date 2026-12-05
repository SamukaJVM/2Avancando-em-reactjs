import './App.css'
import city from "./assets/city.jpg";
import ConditionalRender from './components/ConditionalRender';
import ListRender from './components/ListRender';
import ManageData from './components/ManageData';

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
        {/* - useState na prática */}
        <ManageData />
        {/* - Renderização de lista em componente */}
        <ListRender />
        {/* - Renderização condicional */}
        <ConditionalRender />
      </div>
    </>
  )
}

export default App
