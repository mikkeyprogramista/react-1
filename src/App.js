import './App.css';
import Table from './components/Table';
import people from './people.json';  

export default function App() {
  const formatFirstName = list => list.forEach(e => e.firstName.toUpperCase());
  
  return (
    <div className="App">
        <Table people={people} />
    </div>
  );
}
