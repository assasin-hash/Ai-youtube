import { useState } from 'react'
import { Video, Download, Trash2, Edit, Clock } from 'lucide-react'

type VideoItem = {
  id: string
  title: string
  duration: number
  createdAt: string
  thumbnail: string
  url: string
}

export default function DashboardPage() {
  const [videos, setVideos] = useState<VideoItem[]>([
    {
      id: '1',
      title: 'AI Generated Marketing Video',
      duration: 120,
      createdAt: '2023-07-15',
      thumbnail: 'https://picsum.photos/400/225?random=1',
      url: 'https://example.com/video1.mp4'
    },
    {
      id: '2',
      title: 'Product Demo Animation',
      duration: 90,
      createdAt: '2023-07-10',
      thumbnail: 'https://picsum.photos/400/225?random=2',
      url: 'https://example.com/video2.mp4'
    },
    {
      id: '3',
      title: 'Educational Documentary',
      duration: 300,
      createdAt: '2023-07-05',
      thumbnail: 'https://picsum.photos/400/225?random=3',
      url: 'https://example.com/video3.mp4'
    }
  ])

  const deleteVideo = (id: string) => {
    setVideos(videos.filter(video => video.id !== id))
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <Video className="text-accent-purple" /> My Video Library
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map(video => (
          <div key={video.id} className="bg-dark-800 rounded-xl overflow-hidden border border-dark-700 hover:border-accent-purple transition-colors">
            <div className="relative">
              <img 
                src={video.thumbnail} 
                alt={video.title}
                className="w-full h-48 object-cover"
              />
              <div className="absolute bottom-2 right-2 bg-black/70 px-2 py-1 rounded text-sm flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{Math.floor(video.duration / 60)}m {video.duration % 60}s</span>
              </div>
            </div>
            <div className="p-4">
              <h3 className="text-xl font-semibold mb-2 truncate">{video.title}</h3>
              <p className="text-gray-400 text-sm mb-4">Created: {video.createdAt}</p>
              <div className="flex justify-between">
                <a
                  href={video.url}
                  download
                  className="bg-dark-700 hover:bg-dark-600 text-white py-2 px-4 rounded-lg flex items-center gap-2 transition-colors"
                >
                  <Download className="h-5 w-5" /> Download
                </a>
                <div className="flex gap-2">
                  <button className="bg-dark-700 hover:bg-dark-600 text-white p-2 rounded-lg transition-colors">
                    <Edit className="h-5 w-5" />
                  </button>
                  <button 
                    onClick={() => deleteVideo(video.id)}
                    className="bg-dark-700 hover:bg-red-900/50 text-red-500 p-2 rounded-lg transition-colors"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}