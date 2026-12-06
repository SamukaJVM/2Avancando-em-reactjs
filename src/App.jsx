import { useState } from 'react';
import './App.css'
import city from "./assets/city.jpg";
import CarDetails from './components/CarDetails';
import ChangeMessageState from './components/ChangeMessageState';
import ConditionalRender from './components/ConditionalRender';
import Container from './components/Container';
import ExecuteFunction from './components/ExecuteFunction';
import Fragment from './components/Fragment';
import ListRender from './components/ListRender';
import ManageData from './components/ManageData';
import MessageState from './components/MessageState';
import ShowUserName from './components/ShowUserName';

function App() {

  const cars = [
    { id: 1, brand: "Ferrari", color: "Amarelo", km: 0 },
    { id: 2, brand: "KIA", color: "Branco", km: 200000 },
    { id: 3, brand: "Renault", color: "Azul", km: 32000 },
  ]

  function showMessage() {
    console.log("Evento do componente pai");
  }

  const [message, setMessage] = useState();

  const handleMessage = (msg) => {
    setMessage(msg);
  };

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
        {/* loop com array de obj */}
        {cars.map((car) => (
          <CarDetails
            key={car.id}
            brand={car.brand}
            color={car.color}
            km={car.km}
          />
        ))}
        {/* fragments */}
        <Fragment />
        {/* children prop */}
        <Container>
          <p>Eu sou do componente superior</p>
        </Container>
        <Container>
          <div>
            <p>Eu tbm, Testando o componente Container</p>
          </div>
        </Container>
        {/* - Função como prop */}
        <ExecuteFunction myFunction={showMessage} />
        {/* state lift */}
        <MessageState msg={message} />
        <ChangeMessageState handleMessage={handleMessage} />
      </div>
    </>
  )
}

export default App
