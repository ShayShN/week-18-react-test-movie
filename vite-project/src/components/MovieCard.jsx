import Seats from "../pages/Seats"
import { Link } from 'react-router-dom';
import useMoviesStore from "../store/Zustandstore";

export default function MovieCard({ movie }) {

    const { setClick } = useMoviesStore()



    return (
        <div className="flex flex-col border rounded-2xl w-[25vw] overflow-hidden">
            <Link to={'/details'} onClick={() => setClick(movie)}  >
                <img className="w-full" src={movie.Images[0]} />
            

            <div className="p-3">
                <h2>{movie.Title}</h2>
                <p>Year:  {movie.Year}</p>
                <p>Runtime: {movie.Runtime}</p>
                <p>Genre:  {movie.Genre}</p>
                <p>Language:{movie.Language}</p>
            </div>
            </Link>
            <Link className="bg-yellow-300 self-center p-2 rounded-2xl w-[60%] hover:cursor-pointer"
                to={'/seats'}>
                Select Seats
            </Link>


        </div>
    )
}