import logo from './logo.svg';
import './App.css';
import Saludo from './Saludo';
import Contador from './Contador';
import SaludoPersonalizado from './SaludoPersonalizado';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <Saludo nombre="Ana" />
        <Saludo nombre="Luis" />
        <Saludo nombre="María" />
        <Contador />
        <SaludoPersonalizado />
      </header>
    </div>
  );
}

export default App;
