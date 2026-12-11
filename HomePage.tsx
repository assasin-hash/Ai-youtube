import { Link } from 'react-router-dom'
import { ArrowRight, Video } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="max-w-4xl mx-auto text-center">
      <h1 className="text-5xl font-bold mb-6 glow-text">
        Turn Your Imagination Into Videos
      </h1>
      <p className="text-xl text-gray-300 mb-10">
        Create stunning AI-powered videos up to 15 minutes long using nothing but your imagination.
      </p>
      
      <div className="flex flex-col md:flex-row justify-center gap-4 mb-16">
        <Link 
          to="/generate" 
          className="bg-accent-purple hover:bg-accent-purple/90 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-all glow-effect"
        >
          Generate Video <ArrowRight className="h-5 w-5" />
        </Link>
        <Link 
          to="/dashboard" 
          className="bg-dark-700 hover:bg-dark-600 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-all"
        >
          View Dashboard <Video className="h-5 w-5" />
        </Link>
      </div>

      <div className="bg-dark-800 rounded-xl p-6 border border-dark-700">
        <h2 className="text-2xl font-bold mb-4">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Describe Your Video",
              description: "Enter a detailed prompt describing the video you want to create."
            },
            {
              title: "Customize Settings",
              description: "Choose duration, aspect ratio, style, and other options."
            },
            {
              title: "Generate & Download",
              description: "Get your AI-generated video ready in minutes."
            }
          ].map((step, index) => (
            <div key={index} className="bg-dark-700 p-4 rounded-lg">
              <div className="text-accent-purple text-2xl font-bold mb-2">{index + 1}</div>
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-400">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}