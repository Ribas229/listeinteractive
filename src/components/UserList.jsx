import { useEffect, useState } from "react";

function UserList({search}){
    const [users, setUsers] = useState([]);
    const [error, setError] = useState(false); 

    useEffect(() => {
        async function fetchUsers(){
            try{
                const response = await fetch("https://jsonplaceholder.typicode.com/users"
                ); 
                const data = await response.json();
                setUsers(data);
            }catch (err) {
                setError(true);
            }
        }
        fetchUsers();
    }, []);

    //Filtrer par nom 
    const filteredUsers = users.filter(user => user.name.toLowerCase().includes(search.toLowerCase()));
    if (error) return <p>Erreur de chargement</p>;

    return(
        <ul>
            {filteredUsers.map(user => (
                <li key={user.id}>
                   {user.name} {user.email}
                </li>
            ))}
        </ul>
    );

}

export default UserList;