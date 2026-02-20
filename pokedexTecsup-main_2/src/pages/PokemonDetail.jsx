import axios from "axios"
import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"

const PokemonDetail = () => {

    const { id } = useParams()
    const [pokemonUnique, setPokemonUnique] = useState(null)

    console.log(id)

    useEffect(() => {
        const fetchPokemonUnique = async () => {
            try {
                const response = await axios.get(`https://dragonball-api.com/api/characters/${id}`)
                console.log(response?.data)
                setPokemonUnique(response?.data)
            }
            catch (err) {
                console.log(err)
            }
        }
        fetchPokemonUnique()
        console.log("")
    }, [])

       return (
        <>
  <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-gray-100">

    <div className="w-full max-w-md md:max-w-2xl rounded-2xl bg-white shadow-2xl 
                    p-6 md:p-10 flex flex-col items-center gap-6">

      <div className="w-full">
        <Link 
          to="/pokedex" 
          className="bg-purple-600 hover:bg-purple-800 hover:scale-105 text-white px-5 py-2 rounded-full 
          transition duration-300 inline-block"
        >
          Volver
        </Link>
      </div>

      <span className="text-blue-600 font-bold text-lg">
        {pokemonUnique?.race}
      </span>

      <img
        src={pokemonUnique?.image}
        alt={pokemonUnique?.name}
        className="w-40 md:w-60 object-contain"
      />

      <div className="text-center space-y-2">
        <p className="text-blue-600 font-semibold">
          #KI: {pokemonUnique?.ki}
        </p>

        <p className="text-gray-500">
          #  {pokemonUnique?.id}
        </p>

        <p className="text-gray-700 text-sm md:text-base">
          {pokemonUnique?.description}
        </p>
      </div>

    </div>
  </div>
  </>
)
}

export default PokemonDetail