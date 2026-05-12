import { useEffect, useState } from "react";

export default function useFetchData(key, url, options = {}) {


    //state
    const [data, setData] = useState(null)
    const [pending, setPending] = useState(true)
    const [error, setError] = useState(null)

    async function fetchPokemon(url, options) {

        try {
            const response = await fetch(url, options);

            if (!response.ok) {
                throw new Error("Error " + response.status)
            }

            let result = null


            if (response.headers.get("content-type").includes("application/json")) {
                result = await response.json();

            } else if (response.headers.get("content-type").includes("text/plain")) {
                result = await response.text();

            }

            setData(result);
            if (key) {
                sessionStorage.setItem(key, JSON.stringify(result))
                sessionStorage.setItem(key + "_expires", data.now() + 1000 * 60 * 30)
            }

        } catch (error) {
            setError(error.message)

        } finally {
            setPending(false)
        }
    }

    useEffect(function () {
        let cachedData = null
        let cacheExpires = null
        if (key) {
            cachedData = sessionStorage.getItem(key)
            cacheExpires = sessionStorage.getItem(key + "_expires")
        }

        if (cachedData && cacheExpires && Data.now() < parseInt(cacheExpires)) {
            console.log("working");

            setData(JSON.parse(cachedData))
            setPending(false)
            return
        }



        fetchPokemon(url, options)
    }, [url])



    return { data, pending, error }
}

// fetchData()
// }, [url])
// try {
//     const respone = await fetch(url)
//     if (!respone.ok) {
//         setData(null)
//         throw new Error(`Error ${respone.status}`)
//     }
//     const json = await respone.json()
//     setData(json)
//     setError(null)