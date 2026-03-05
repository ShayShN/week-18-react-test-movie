import React, { useEffect } from 'react'
import { GlobalContext } from '../store/Zustandstore';

export default function Home() {

    useEffect(() => {
        const { dataset, setDataset } = useContext(GlobalContext);
        const [search, setSearch] = useState("");

        if (dataset.length === 0) {
            fetch("http://localhost:3001/")
                .then(res => res.json())
                .then(data => setDataset(data));
        }
    }, []);

    const filtered = dataset.filter(movie =>
        (movie.Title?.toLowerCase().includes(search.toLowerCase())));

    return (
        <section>
            <h1>Movie Night</h1>
            <p>Search a movie and pick your seats</p>
            <input
                className='border rounded-2xl p-3 w-[60vw]' type="text" placeholder='Search movie by title...'
                value={search}
                onChange={e => setSearch(e.target.value)}
            />

            <div>
                <p></p>
            </div>
        </section>
    )
}
