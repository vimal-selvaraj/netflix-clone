import type { MovieListProps, Movie } from '../utils/types'
import MovieCard from './MovieCard'

const MovieList = ({Movies}:MovieListProps) => {
  return (
   <div className='relative'>
    <ul className="flex overflow-x-scroll overflow-y-visible space-x-4 px-4 md:px-6 py-4 scrollbar-hide relative gap-x-4">
      {
         Movies.map((item:Movie)=>{
            return(
              <li key={item.id} className="movie-wrapper relative">
                <MovieCard Movie={item}/>
                <span className="trending-number">{Movies.indexOf(item)+1}</span>
              </li>
            )
          })
      }
    </ul>
   </div>
  )
}

export default MovieList
