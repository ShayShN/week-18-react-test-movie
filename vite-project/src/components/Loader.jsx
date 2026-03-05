import React from 'react'

export default function Loader({ movie }) {
  return (
    <div>
        <img className="size-full" src={movie.Images[1]} />
            <h2>{movie.Title}</h2>
            <p>Year:  {movie.Year}</p>
            <p>Runtime: {movie.Runtime}</p>
            <p>Genre:  {movie.Genre}</p>
            <p>Language:{movie.Language}</p>
    </div>
  )
}
