import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function BoutonTheme() {
    //useContext permet d’accéder à ThemeContext
    const { theme, toggleTheme} = useContext(ThemeContext); 
    
    return(
        <button onClick={toggleTheme}>
            Changer le thème {theme}
        </button>
    );
}

export default BoutonTheme;