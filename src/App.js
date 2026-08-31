import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <h1>Meu primeiro projeto React com CI/CD! 🚀</h1>
        <p>
          Site publicado e atualizado automaticamente via GitHub Actions.
        </p>
      </header>
    </div>
  );
}

export default App;
