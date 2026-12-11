import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Video, Download, Clock, AspectRatio, Film, Music, Type } from 'lucide-react'

type FormData = {
  prompt: string
  duration: number
  aspectRatio: string
  quality: string
  style: string
  voiceover: boolean
  backgroundMusic: boolean
  subtitles: boolean
}

export default function GeneratePage() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>()
  const [isGenerating, setIsGenerating] = useState(false)
  const [progress, setProgress] = useState(0)
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null)

  const onSubmit = async (data: FormData) => {
    setIsGenerating(true)
    setProgress(0)
    
    // Simulate video generation
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsGenerating(false)
          setGeneratedVideo('https://example.com/generated-video.mp4') // Mock URL
          return 100
        }
        return prev + 5
      })
    }, 500)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <Video className="text-accent-purple" /> Generate New Video
      </h1>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label htmlFor="prompt" className="block text-lg font-medium mb-2">
            Video Prompt
          </label>
          <textarea
            id="prompt"
            {...register('prompt', { required: 'Prompt is required' })}
            className="w-full bg-dark-700 border border-dark-600 rounded-lg p-4 focus:ring-2 focus:ring-accent-purple focus:border-transparent"
            rows={5}
            placeholder="Describe the video you want to create in detail..."
          />
          {errors.prompt && <p className="text-red-500 mt-1">{errors.prompt.message}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-lg font-medium mb-2 flex items-center gap-2">
              <Clock /> Duration (seconds)
            </label>
            <input
              type="number"
              {...register('duration', { 
                required: 'Duration is required',
                min: { value: 10, message: 'Minimum 10 seconds' },
                max: { value: 900, message: 'Maximum 900 seconds (15 minutes)' }
              })}
              className="w-full bg-dark-700 border border-dark-600 rounded-lg p-3 focus:ring-2 focus:ring-accent-purple focus:border-transparent"
              placeholder="10-900"
              defaultValue={60}
            />
            {errors.duration && <p className="text-red-500 mt-1">{errors.duration.message}</p>}
          </div>

          <div>
            <label className="block text-lg font-medium mb-2 flex items-center gap-2">
              <AspectRatio /> Aspect Ratio
            </label>
            <select
              {...register('aspectRatio')}
              className="w-full bg-dark-700 border border-dark-600 rounded-lg p-3 focus:ring-2 focus:ring-accent-purple focus:border-transparent"
              defaultValue="16:9"
            >
              <option value="16:9">16:9 (Widescreen)</option>
              <option value="9:16">9:16 (Vertical)</option>
              <option value="1:1">1:1 (Square)</option>
            </select>
          </div>

          <div>
            <label className="block text-lg font-medium mb-2 flex items-center gap-2">
              <Film /> Quality
            </label>
            <select
              {...register('quality')}
              className="w-full bg-dark-700 border border-dark-600 rounded-lg p-3 focus:ring-2 focus:ring-accent-purple focus:border-transparent"
              defaultValue="1080p"
            >
              <option value="720p">720p HD</option>
              <option value="1080p">1080p Full HD</option>
              <option value="4K">4K Ultra HD</option>
            </select>
          </div>

          <div>
            <label className="block text-lg font-medium mb-2 flex items-center gap-2">
              <Film /> Style
            </label>
            <select
              {...register('style')}
              className="w-full bg-dark-700 border border-dark-600 rounded-lg p-3 focus:ring-2 focus:ring-accent-purple focus:border-transparent"
              defaultValue="realistic"
            >
              <option value="realistic">Realistic</option>
              <option value="cinematic">Cinematic</option>
              <option value="animated">Animated</option>
              <option value="documentary">Documentary</option>
              <option value="cartoon">Cartoon</option>
              <option value="professional">Professional</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center">
            <input
              type="checkbox"
              id="voiceover"
              {...register('voiceover')}
              className="h-4 w-4 text-accent-purple focus:ring-accent-purple border-dark-600 rounded"
            />
            <label htmlFor="voiceover" className="ml-2 flex items-center gap-2">
              <Music /> Voiceover
            </label>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="backgroundMusic"
              {...register('backgroundMusic')}
              className="h-4 w-4 text-accent-purple focus:ring-accent-purple border-dark-600 rounded"
            />
            <label htmlFor="backgroundMusic" className="ml-2 flex items-center gap-2">
              <Music /> Background Music
            </label>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="subtitles"
              {...register('subtitles')}
              className="h-4 w-4 text-accent-purple focus:ring-accent-purple border-dark-600 rounded"
            />
            <label htmlFor="subtitles" className="ml-2 flex items-center gap-2">
              <Type /> Subtitles
            </label>
          </div>
        </div>

        <button
          type="submit"
          disabled={isGenerating}
          className="w-full bg-accent-purple hover:bg-accent-purple/90 text-white font-bold py-4 px-6 rounded-lg flex items-center justify-center gap-2 transition-all glow-effect disabled:opacity-50"
        >
          {isGenerating ? 'Generating...' : 'Generate Video'}
        </button>
      </form>

      {isGenerating && (
        <div className="mt-8 bg-dark-800 p-6 rounded-xl border border-dark-700">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Video /> Video Generation Progress
          </h2>
          <div className="w-full bg-dark-700 rounded-full h-4 mb-2">
            <div
              className="bg-gradient-to-r from-accent-purple to-accent-blue h-4 rounded-full"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-right text-gray-400">{progress}% complete</p>
          <p className="mt-2 text-gray-400">
            Estimated time remaining: {Math.floor((100 - progress) / 5)} seconds
          </p>
        </div>
      )}

      {generatedVideo && (
        <div className="mt-8 bg-dark-800 p-6 rounded-xl border border-dark-700">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Video /> Your Generated Video
          </h2>
          <div className="aspect-video bg-dark-700 rounded-lg mb-4 flex items-center justify-center">
            <video controls className="w-full h-full rounded-lg">
              <source src={generatedVideo} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          <a
            href={generatedVideo}
            download="ai-generated-video.mp4"
            className="bg-accent-blue hover:bg-accent-blue/90 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-all glow-effect"
          >
            <Download /> Download Video
          </a>
        </div>
      )}
    </div>
  )
}