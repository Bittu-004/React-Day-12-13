import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";

export default function Github(){
     
    const {name} = useParams();
    const navigate = useNavigate();
    const [Profile, setProfile] = useState(null);
    const [username, setUsername] = useState(name);
    
    async function fetchuser() {
        const response = await fetch(`https://api.github.com/users/${name}`);
        const data = await response.json();
        setProfile(data);
    }

    useEffect(()=>{
      if (name) fetchuser(name);
    },[name]);

    function handleSearch(){
        navigate(`/Github/${username}`);
    }

    return(
        <>
        <div className="main">
            <h1>My GitHub Profile</h1>

            {/* Search box */}
            <input type="text" value={username} placeholder="Enter Github username" onChange={(e)=> setUsername(e.target.value)} className="inp"></input>
            <button onClick={handleSearch} className="but">Search</button>


            {/* Display the user data */}
            {Profile && (
            <div className="box">
                <img src={Profile?.avatar_url}></img>
                <h2>{Profile?.login}</h2>
                <p>Profile name: {Profile?.name}</p>
                <p>Follower: {Profile?.followers}</p>
                <p>Following: {Profile?.following}</p>
                
            </div>
            )}
        </div>
        </>
    ) 
}