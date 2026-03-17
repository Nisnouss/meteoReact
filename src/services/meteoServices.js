const getTownName = document.createElement("input")
getTownName.type = "text"
getTownName.id = "searchTown"
getTownName.placeholder = "Veuillez saisir la ville..."

document.body.appendChild(getTownName)


export async function fetchMeteoDatas() {
    const getTownNameValue = getTownName.value
    const API_URL = `https://geocoding-api.open-meteo.com/v1/search?name=${getTownNameValue}&count=1&language=fr&format=json`
    const req = await fetch(API_URL)

    if(!req.ok){
        throw new Error("Erreur lors que la récupération des données")
    }

    const datas = await req.json()

    if(getTownNameValue === 0){
        throw new Error("Champ de texte vide !")
    }

    if(datas.results == null || datas.results.length === 0){
        throw new Error("La ville n'existe pas.")
    }

    const ville = datas.results[0].name
    const latitude = datas.results[0].latitude
    const longitude = datas.results[0].longitude

    const API_URL2 = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`

    const req_2 = await fetch(API_URL2)

    const datas_2 = await req_2.json()

    const temperature = datas_2.current_weather.temperature
    const description = datas_2.current_weather.weathercode

    return {ville, temperature, description}
}