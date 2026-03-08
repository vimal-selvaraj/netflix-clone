import { useNavigate } from '@tanstack/react-router'
import type { Movie, MovieProps } from "../utils/types"
import {Card} from "@/components/ui/card"


const MovieCard = ({Movie}:MovieProps) => {
   const navigate = useNavigate()

  const handleMovieClick = (movie: Movie) => {
    navigate({
      to: '/Movie/$MovieId',
      params: { MovieId: movie.id.toString() }
    })
  }
  return (
    <Card 
      aria-atomic="true" 
      aria-live="polite" 
      className="rounded cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow outline-blue-200 py-0 px-0 border-0 sm:w-[7rem] sm:h-[9.8rem] lg:w-[11.25rem] lg:h-[15.75rem]"
      onClick={()=>handleMovieClick(Movie)}      
    >
      <img loading='lazy' src={Movie.image} alt={Movie.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110 z-10 rounded"/>
    </Card>
  )
}

export default MovieCard
