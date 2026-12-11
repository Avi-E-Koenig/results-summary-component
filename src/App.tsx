import ResultCard from './components/ResultCard/ResultCard';
import data from './data.json';
import './App.css';

function App() {
  return (
    <main className="page">
      <ResultCard results={data} />
    </main>
  );
}

export default App;
