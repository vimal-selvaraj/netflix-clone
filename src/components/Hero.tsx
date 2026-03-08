const Hero = () => {
  return (
    <div className="bg-[url(/src/assets/hero-background.png)] h-150 w-full">
      <div className="absolute inset-0 bg-gradient-to-br from-black/95 to-black/70 from-black/95 pointer-events-none banner top-20 h-150  bg-cover bg-center">
        <div className="relative z-10 flex flex-col items-center width-full items-center justify-center text-white h-150">
          <div className="text-white text-center items-center">
            <h2 className="px-8 text-3xl font-extrabold">Unlimited movies,TV shows, and more</h2>
            <p className="px-10 text-base my-3 font-md">Starts at $7.99, Cancel at anytime</p>
            <button className="p-2 bg-red-500 rounded-lg my-2">Restart your membership</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
