import { Link } from '@tanstack/react-router'
import SearchBar from './SearchBar'
import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/react'

export default function Header() {
  return (
    <div className="flex items-center justify-between h-20 bg-black text-white container1">
      <div className="text-3xl font-bold py-2"><Link to="/">NETFLIX</Link></div>
      <div className='flex items-center gap-2'>
        <Show when="signed-out">
          <SignInButton /> /
          <SignUpButton />
        </Show>
        <Show when="signed-in">
          <SearchBar/>
          <UserButton />
        </Show>
      </div>
    </div>
  )
}
