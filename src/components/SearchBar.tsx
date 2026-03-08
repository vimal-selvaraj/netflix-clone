import { useState, useRef, useEffect } from "react"
import { Search } from "lucide-react"
// import { useSearchStore } from "@/store/SearchStore"
import { useNavigate } from "@tanstack/react-router"
import { useSearchStore } from "#/store/SearchStore"

const SearchBar = () => {
  const [searchShow, setSearchShow] = useState(false)
  const internalRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  // const [searchInput, setSearchInput] = useState("")
  // const [searchDebouncedQuery, setSearchDebouncedQuery] = useState("")
  const performSearch = useSearchStore((state) => state.performSearch)
 

  const handleSearch = () => {
    if (searchShow) {
      internalRef.current?.focus()
    } else {
      setSearchShow(true)
    }
  }

  useEffect(() => {
    const handleClickOutside = () => {
      if (internalRef.current && !internalRef.current.contains(event?.target as Node)) setSearchShow(false)
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => { document.addEventListener('mousedown', handleClickOutside) }

  }, [])

  // useEffect(() => {
  //   const timer = setTimeout(()=>{
  //     setSearchDebouncedQuery(searchInput)
  //   },500)
  //   return ()=>{
  //     clearTimeout(timer)
  //   }
  // },[searchInput])
  // console.log("debounced", searchDebouncedQuery)

  // useEffect(()=>{
  //   if(!searchDebouncedQuery.trim() || searchDebouncedQuery.length<2) return
  //   else{
  //     console.log("searchRes",MOVIE_DATA.filter((item)=>item.title.toLowerCase().includes(searchDebouncedQuery.toLowerCase())))
  //   }

  // },[searchDebouncedQuery])

  const searchQuery = (query: string) => {
    if(!query.trim() || query.length<2) {
      console.log("invalid query, navigating to home")
      navigate({ to: '/' })
      return
    }
   performSearch(query)
    navigate({
      to: '/Search',
      search: (old:any) => ({ ...old, movie: query }),
    })
  }

  const handleSearchChange = (event:any) => {
    searchQuery(event.target.value)
  }


  return (
    <div className="flex items-center gap-2" >
      {searchShow ?
       <div className="flex items-center gap-2 rounded-md px-2 py-1">
        <Search className="text-gray-400 w-5 h-5 cursor-pointer" />
        <input 
            ref={internalRef} 
            type='text' 
            placeholder="Search" 
            className="p-2 rounded border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-600" 
            onChange={handleSearchChange}
          />
       </div> :
      <button onClick={handleSearch}><Search className="text-gray-400 w-5 h-5 cursor-pointer" /></button>
      }   
    </div>
  )
}

export default SearchBar
