import { Link } from 'react-router-dom'
import { Video, Home, User, LogIn } from 'lucide-react'

export default function Navbar() {
  return (
    <nav className="bg-dark-800 border-b border-dark-700">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2">
          <Video className="text-accent-purple h-8 w-8" />
          <span className="text-xl font-bold bg-gradient-to-r from-accent-purple to-accent-blue bg-clip-text text-transparent">
            AI VideoGen
          </span>
        </Link>
        
        <div className="flex items-center space-x-4">
          <Link to="/" className="flex items-center space-x-1 hover:text-accent-purple transition-colors">
            <Home className="h-5 w-5" />
            <span>Home</span>
          </Link>
          <Link to="/dashboard" className="flex items-center space-x-1 hover:text-accent-purple transition-colors">
            <User className="h-5 w-5" />
            <span>Dashboard</span>
          </Link>
          <Link to="/auth" className="flex items-center space-x-1 hover:text-accent-purple transition-colors">
            <LogIn className="h-5 w-5" />
            <span>Login</span>
          </Link>
        </div>
      </div>
    </nav>
  )
}