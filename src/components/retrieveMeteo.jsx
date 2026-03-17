// import { useEffect, useState } from "react"
// import 'src/'

import { useMeteo } from "../hooks/useMeteo"

function RetrieveInfos(){
//         const handleInfos = () =>{

//         }
//     }, [])

    const {meteo, loading, error} = useMeteo()
    if(loading) return <p>Chargement</p>
    if(error) return <p>Erreur : {error}</p>
    return(
        <>
        <div id="displayInfo">
            <p>Ville: {meteo.ville}</p>
            <p>Température: {meteo.temperature}</p>
            <p>Description: {meteo.description}</p>
        </div>
        <button id="displayMeteoButton">Afficher la météo</button>
        </>
    )
}

export default RetrieveInfos