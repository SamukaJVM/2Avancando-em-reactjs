import './App.css'
import city from "./assets/city.jpg";
import CarDetails from './components/CarDetails';
import ConditionalRender from './components/ConditionalRender';
import ListRender from './components/ListRender';
import ManageData from './components/ManageData';
import ShowUserName from './components/ShowUserName';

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
        {/* - Passando props para componente */}
        <ShowUserName name="Samuel" />
        {/* - Destructuring em props */}
        <CarDetails brand="Volkswagen" km={50000} color="Prata" />
        {/* - Reaproveitamento de componentes */}
        <CarDetails brand="VW" color="Vermelho" km={535} />
        <CarDetails brand="Fiat" color="Branco" km={0} />
      </div>
    </>
  )
}

export default App
