import React, { useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

export const TramandaiSection: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  useEffect(() => {
    const video = document.getElementById('tramandai-video') as HTMLVideoElement;
    if (video) {
      video.addEventListener('loadeddata', () => setVideoLoaded(true));
      video.muted = isMuted;
      if (isPlaying) {
        video.play().catch(e => console.log('Erro ao reproduzir vídeo:', e));
      } else {
        video.pause();
      }
    }
  }, [isPlaying, isMuted]);

  return (
    <section className="w-full py-16 bg-gradient-to-b from-blue-50 to-blue-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-600 mb-4">
            🌊 Chegou o momento esperado da nova unidade
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            É com muita alegria que anunciamos a abertura da nossa nova unidade em Tramandaí!
            Um espaço pensado com todo carinho para oferecer o melhor atendimento em saúde mental no litoral.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-lg shadow-2xl bg-white">
            <div className="aspect-video relative">
              <video
                id="tramandai-video"
                className="w-full h-full object-cover"
                src="/images/tramandai.mp4"
                poster="/images/clinica5.jpg"
                loop
                playsInline
              />

              {/* Video controls overlay */}
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <div className="flex flex-col items-center space-y-4">
                  {!isPlaying && (
                    <button
                      onClick={togglePlay}
                      className="bg-white/90 hover:bg-white text-gray-800 p-4 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
                      aria-label="Reproduzir vídeo"
                    >
                      <Play className="w-8 h-8" />
                    </button>
                  )}

                  {isPlaying && (
                    <div className="flex space-x-4">
                      <button
                        onClick={togglePlay}
                        className="bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
                        aria-label="Pausar vídeo"
                      >
                        <Pause className="w-6 h-6" />
                      </button>

                      <button
                        onClick={toggleMute}
                        className="bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
                        aria-label={isMuted ? "Ativar som" : "Silenciar"}
                      >
                        {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Loading indicator */}
              {!videoLoaded && (
                <div className="absolute inset-0 bg-gray-100 flex items-center justify-center">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
                    <p className="text-gray-600">Carregando vídeo...</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="text-center mt-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-3xl mb-2">🏥</div>
              <h3 className="font-semibold text-blue-600 mb-2">Estrutura Moderna</h3>
              <p className="text-sm text-gray-600">Ambientes acolhedores e equipamentos de última geração</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-3xl mb-2">👨‍⚕️</div>
              <h3 className="font-semibold text-blue-600 mb-2">Equipe Especializada</h3>
              <p className="text-sm text-gray-600">Profissionais qualificados e experientes</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-3xl mb-2">🌊</div>
              <h3 className="font-semibold text-blue-600 mb-2">Localização Privilegiada</h3>
              <p className="text-sm text-gray-600">No coração de Tramandaí, fácil acesso</p>
            </div>
          </div>

          <div className="text-center">
            <p className="text-gray-600 text-sm">
              Em breve mais informações sobre nossa nova unidade!
            </p>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 max-w-md mx-auto">
            <p className="text-yellow-800 text-sm font-medium">
              🎊 Grandes novidades chegando em dezembro! Fique ligado!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};