import { createFileRoute } from '@tanstack/react-router'
import { useSearchStore } from '../store/SearchStore'
import MovieList from '#/components/MovieList'
import '../App.css'

export const Route = createFileRoute('/Search')({
  component: SearchComponent,
})

function SearchComponent () {
    const searchResults = useSearchStore((state:any) => state.searchResults)
  return (
    <>
    {
          searchResults?.length > 0 ? 
          <MovieList Movies={searchResults}/> :
          <div className='container1 mt-2' >No search results found</div>
    }
    </>
  )
}
