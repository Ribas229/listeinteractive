function SearchBar({search, setSearch}){
   return(
    <input 
    type="text"
    placeholder="Rechercher un utilisateur..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}/>
   );
}

export default SearchBar;