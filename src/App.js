import './App.css';
import TaskList from './components/TaskList';
import GlobalStyle from './style/GlobalStyle';

function App() {
  return (
    <div className="App">
      <GlobalStyle/>
     < TaskList/>
    </div>
  );
}

export default App;
