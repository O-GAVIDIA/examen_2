import { Link } from "react-router-dom"

const Home = () => {
    return (
        <div className="flex flex-col justify-center items-center h-screen">

          
        <div className="w-40 h-40 rounded-full mb-5 animate-bounce overflow-hidden border-4 border-purple-600">
    <img
        src="/imagenes/goku.png" 
        alt="Dragon Ball"
        className="w-full h-full object-cover"
        />
     </div>


            <h1 className="text-5xl font-extrabold text-gray-700 mb-7 text-center">Bienvenido Guerrero Z</h1>
            <h3 className="text-xl text-center text-gray-700 mb-7">Despierta tu poder… ¡y supera tus límites!.</h3>
            <Link
                to="/pokedex"
                className="bg-purple-600 hover:bg-purple-800 hover:scale-105 text-white px-6 py-4 rounded-full cursor-pointer transition duration-300"
            >
                🚀 Ir a ver Guerreros
            </Link>
        </div>
    )
}
export default Home