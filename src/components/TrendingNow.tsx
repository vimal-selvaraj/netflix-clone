import MovieList from "./MovieList"
import MOVIE_DATA from '../utils/mockData.json'
const TrendingNow = () => {
  return (
    <div className="container1">
      <h1 className="text-xl font-bold my-1">Trending Now</h1>
        <div className="mx-auto">
          {MOVIE_DATA.length>0 ? <MovieList Movies={MOVIE_DATA}/> : <div>No movies found</div>}
        </div>
    </div>
  )
}

export default TrendingNow
