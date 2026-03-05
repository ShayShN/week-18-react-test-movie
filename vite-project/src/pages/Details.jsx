import React from 'react'
import useMoviesStore from '../store/Zustandstore'
import Loader from '../components/Loader'


export default function Details() {
    const { movies, setMovies, setClick } = useMoviesStore()
    const [search, setSearch] = useState("")

    useEffect(() => {
    
            const loadmovie = async () => {
                try {
                    const data = await getDataMovies()
                    setMovies(data)
                } catch (err) {
                    console.error(err.message)
                }
            }
    
            if (movies.length === 0) {
                loadmovie()
            }
    
        }, [])

        const filtered = movies.find(movie =>
        movie.Title?.toLowerCase().includes(search.toLowerCase())
    )

  return (
    <div>
        <Loader movie={filtered}></Loader>
    </div>
  )
}
