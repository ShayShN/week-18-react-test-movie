import React, { useEffect, useState } from 'react'
import useMoviesStore from '../store/Zustandstore'
import Loader from '../components/Loader'
import { getDataMovies } from "../api/fetchWrapper";


export default function Details() {
    const { movies, setMovies, click } = useMoviesStore()
    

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

    

  return (
    <div>
        <Loader movie={click}/>
    </div>
  )
}
