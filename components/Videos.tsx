import React from 'react';
import { Play } from 'lucide-react';

// Placeholder mock data since actual video URLs weren't provided, 
// using visual placeholders to represent the UI.
const VIDEOS = [
  { title: 'Maternidade Unimed', image: 'https://picsum.photos/id/449/600/350' },
  { title: 'Exames Laboratoriais', image: 'https://picsum.photos/id/20/600/350' },
  { title: 'Fisioterapia', image: 'https://picsum.photos/id/75/600/350' },
  { title: 'Centro de Imagem', image: 'https://picsum.photos/id/5/600/350' }
];

const Videos: React.FC = () => {
  return (
    <section id="videos" className="py-20 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-unimed font-semibold tracking-wide uppercase">Institucional</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Veja como cuidamos de você
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {VIDEOS.map((video, idx) => (
            <div key={idx} className="relative group rounded-xl overflow-hidden shadow-lg cursor-pointer aspect-video bg-gray-900">
               <img 
                 src={video.image} 
                 alt={video.title}
                 className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity"
               />
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/90 p-4 rounded-full shadow-xl group-hover:scale-110 transition-transform">
                     <Play className="w-8 h-8 text-unimed ml-1" />
                  </div>
               </div>
               <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                  <h3 className="text-white font-bold text-lg">{video.title}</h3>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Videos;