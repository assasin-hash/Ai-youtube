export default function Footer() {
  return (
    <footer className="bg-dark-800 border-t border-dark-700 py-6">
      <div className="container mx-auto px-4 text-center text-gray-400">
        <p>© {new Date().getFullYear()} AI Video Generator. All rights reserved.</p>
        <p className="mt-2 text-sm">Turn your imagination into videos with AI.</p>
      </div>
    </footer>
  )
}