//Ex
async function getDashboardData(query) {
    const primaPromise = new Promise((resolve) => {
        fetch(`http://localhost:3333/destinations?search=${query}`).then(results => {
            results.json().then(data => {
                const obj = data[0]
                resolve({ country: obj.country, name: obj.name })
            }).catch(error => {
                console.error("Errore:", error)
                resolve({ country: null, name: null })
            })
        }).catch(error => {
            console.error("Errore:", error)
            resolve({ country: null, name: null })
        })
    })
    const secondaPromise = new Promise((resolve) => {
        fetch(`http://localhost:3333/weathers?search=${query}`).then(results => {
            results.json().then(data => {
                const obj = data[0]
                resolve({ temperature: obj.temperature, weather: obj.weather_description })
            }).catch(error => {
                console.error("Errore:", error)
                resolve({ temperature: null, weather: null })
            })
        }).catch(error => {
            console.error("Errore:", error)
            resolve({ temperature: null, weather: null })
        })
    })
    const terzaPromise = new Promise(resolve => {
        fetch(`http://localhost:3333/airports?search=${query}`).then(results => {
            results.json().then(data => {
                const obj = data[0]
                resolve(obj.name)
            }).catch(error => {
                console.error("Errore:", error)
                resolve(null)
            })
        }).catch(error => {
            console.error("Errore:", error)
            resolve(null)
        })
    })
    return new Promise(resolve => {
        Promise.allSettled([primaPromise, secondaPromise, terzaPromise]).then(results => {
            const data = {
                city: results[0].value.name ,
                country: results[0].value.country,
                temperature: results[1].value.temperature,
                weather: results[1].value.weather,
                airport: results[2].value
            }
            resolve(data)
        })
    })
}

getDashboardData('vienna').then(data => {
    console.log('Dashboard data:', data)
    if (data.city && data.country) {
        console.log(`${data.city} is in ${data.country}.`)
    }
    if (data.temperature && data.weather) {
        console.log(`Today there are ${data.temperature} degrees and the weather is ${data.weather}.`)
    }
    if (data.airport) {
        console.log(`The main airport is ${data.airport}.`)
    }
})


















