import React, { useEffect, useState } from 'react'
import useMoviesStore from '../store/Zustandstore';
import { getDataMovies } from '../api/fetchWrapper';
import MovieCard from '../components/MovieCard';

export default function Home() {

    const { movies, setMovies } = useMoviesStore()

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

    const filtered = movies.filter(movie =>
        movie.Title?.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <section>

            <h1 className='font-bold'>Movie Night</h1>
            <p>Search a movie and pick your seats</p>

            <input
                className='border rounded-2xl p-3 w-[60vw]'
                type="text"
                placeholder='Search movie by title...'
                value={search}
                onChange={e => setSearch(e.target.value)}
            />

            <div className='flex flex-wrap gap-5'>

                {filtered.map((movie) => (
                    <MovieCard
                        key={movie.id}
                        movie={movie}
                        
                    />
                ))}

            </div>

        </section>
    )
}