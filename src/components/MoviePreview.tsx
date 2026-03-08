import ReactPlayer from "react-player"

const MoviePreview = ({ movieId }: { movieId: string }) => {

  return (
    <div>
      <div className="w-screen h-screen bg-black">
      <ReactPlayer
        src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
        playing
        controls
        width="100%"
        height="100%"
      />
    </div>

      
    </div>
  )
}

export default MoviePreview
