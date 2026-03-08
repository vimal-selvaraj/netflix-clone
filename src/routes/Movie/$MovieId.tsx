import { createFileRoute } from '@tanstack/react-router'
import MoviePreview from '#/components/MoviePreview'

export const Route = createFileRoute('/Movie/$MovieId')({
  component: MoviePlayerComponent,
})

function MoviePlayerComponent() {
   const { MovieId } = Route.useParams()

  return (
    <div>
      <MoviePreview movieId={MovieId} />
    </div>
  )
}
