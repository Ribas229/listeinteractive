import { createContext, useState } from "react";

//Création de contexte 
export const ThemeContext = createContext(); 

function ThemeCouleur({ children }) {
    const [theme, setTheme] = useState("light");
    
    //La fonction pour changé le thème 
    const toggleTheme = () => {
        setTheme(prev => (prev === "light" ? "dark" : "light" ));
    }; 

    return(
        <ThemeContext.Provider value={{theme, toggleTheme}}>
            {children}
        </ThemeContext.Provider>     
    );
}

export default ThemeCouleur;