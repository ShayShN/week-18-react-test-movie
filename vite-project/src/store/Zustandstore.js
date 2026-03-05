import { create } from "zustand";

const myCallback = (set) => {
    return {
        movies: [],
        addToCart: (film) => {
            set((state) => {
                return {movies: [...state.movies, film]}
            })
        },
        removeFromCart: (film) => {
            set((state) => {
                return {movies: state.movies.filter((item) => item.id !== film.id)}
            })
        },
        claerCart: () => {
            set({movies: []});
        }
    }
}
const useCartStore = create(myCallback);

export default useCartStore;