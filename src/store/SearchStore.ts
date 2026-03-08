import {create} from 'zustand'
import MOVIE_DATA from '../utils/mockData.json'
import type { Movie } from '../utils/types'

type SearchState = {
    query: string,
    searchResults: Movie[],
    setQuery: (newQuery: string) => void,
    setSearchResults: (results: Movie[]) => void,
    performSearch: (query: string) => void
}

export const useSearchStore = create<SearchState>((set:any) => ({
    query: "",
    searchResults: [] as Movie[],
    setQuery: (newQuery:any) => set({ query: newQuery }),
    setSearchResults: (results:any) => set({ searchResults: results }),
    performSearch: (query:any) => {
      if (!query.trim() || query.length < 2) {
        set({ searchResults: [] })
        return 
      }
      console.log("performing search for:", query)
      const results = MOVIE_DATA.filter((movie) => 
        movie.title.toLowerCase().includes(query.toLowerCase())
      )
      set({ searchResults: results })
    }
  }),
)