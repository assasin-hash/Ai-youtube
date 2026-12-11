import { useState } from 'react'
import { LogIn, UserPlus, Mail, Key } from 'lucide-react'

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)

  return (
    <div className="max-w-md mx-auto bg-dark-800 rounded-xl p-8 border border-dark-700">
      <h1 className="text-3xl font-bold mb-6 text-center flex items-center justify-center gap-2">
        {isLogin ? (
          <>
            <LogIn className="text-accent-purple" /> Login
          </>
        ) : (
          <>
            <UserPlus className="text-accent-purple" /> Register
          </>
        )}
      </h1>

      <form className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1 flex items-center gap-2">
            <Mail className="h-4 w-4" /> Email
          </label>
          <input
            type="email"
            id="email"
            className="w-full bg-dark-700 border border-dark-600 rounded-lg p-3 focus:ring-2 focus:ring-accent-purple focus:border-transparent"
            placeholder="your@email.com"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-1 flex items-center gap-2">
            <Key className="h-4 w-4" /> Password
          </label>
          <input
            type="password"
            id="password"
            className="w-full bg-dark-700 border border-dark-600 rounded-lg p-3 focus:ring-2 focus:ring-accent-purple focus:border-transparent"
            placeholder="••••••••"
          />
        </div>

        {!isLogin && (
          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium mb-1 flex items-center gap-2">
              <Key className="h-4 w-4" /> Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              className="w-full bg-dark-700 border border-dark-600 rounded-lg p-3 focus:ring-2 focus:ring-accent-purple focus:border-transparent"
              placeholder="••••••••"
            />
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-accent-purple hover:bg-accent-purple/90 text-white font-bold py-3 px-6 rounded-lg transition-all glow-effect"
        >
          {isLogin ? 'Login' : 'Register'}
        </button>
      </form>

      <div className="mt-6 text-center">
        <button
          onClick={() => setIsLogin(!isLogin)}
          className="text-accent-purple hover:text-accent-purple/80 transition-colors"
        >
          {isLogin ? 'Need an account? Register here' : 'Already have an account? Login here'}
        </button>
      </div>
    </div>
  )
}