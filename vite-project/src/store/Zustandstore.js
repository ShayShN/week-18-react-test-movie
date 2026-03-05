import { create } from "zustand";

const myCallback = (set) => {
  return {

    movies: [],
    selected: [],
    click: null,

    setClick: (click) => set({ click }),
    setMovies: (movies) => set({ movies }),

    addToCart: (movie) =>
      set((state) => ({
        selected: [...state.selected, movie],
      })),

    removeFromCart: (movie) =>
      set((state) => ({
        selected: state.selected.filter(
          (item) => item.id !== movie.id
        ),
      })),

    clearCart: () => set({ selected: [] }),

  };
};

const useMoviesStore = create(myCallback);

export default useMoviesStore;