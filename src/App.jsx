import { useContext, useState } from 'react'
import ThemeCouleur from './context/ThemeContext';
import { ThemeContext } from './context/ThemeContext';
import SearchBar from './components/SearchBar';
import UserList from './components/UserList';
import BoutonTheme from './components/ThemeSwitcher';
import "./App.css";


function AppContent() {
  const {theme} = useContext(ThemeContext);
  const [search, setSearch] = useState("");

  return (
    
      <div className={theme}>
        <h1>Liste interactive</h1>
        <BoutonTheme />
        <SearchBar search={search} setSearch={setSearch} />
        <UserList search={search} />
      </div>
      
    
  );
}

function App() {
  return(
    <ThemeCouleur>
       <AppContent/>
    </ThemeCouleur>
  )
}
export default App;
