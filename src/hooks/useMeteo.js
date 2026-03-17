import { useEffect, useState } from "react";
import { fetchMeteoDatas } from "../services/meteoServices";

export function useMeteo(){
    const [meteo, setMeteo] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        async function loadMeteo() {
            try {
                const retrievedMeteo = await fetchMeteoDatas()
                setMeteo(retrievedMeteo)
            }catch (error) {
                setError(error.message)
            }finally{
                setLoading(false)
            }
        }
        loadMeteo()
    }, [])

    return{meteo, loading, error}
}