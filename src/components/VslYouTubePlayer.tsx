import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {Play, RotateCcw, Volume2, VolumeX} from 'lucide-react';
import {
  computeProgressPercent,
  extractYouTubeVideoId,
  formatVideoTime,
} from '../lib/youtubePlayer';

interface YouTubePlayerInstance {
  playVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  getCurrentTime: () => number;
  getDuration: () => number;
  destroy: () => void;
}

interface YouTubePlayerEvent {
  target: YouTubePlayerInstance;
  data?: number;
}

interface YouTubeNamespace {
  Player: new (
    element: HTMLElement,
    options: {
      videoId: string;
      host?: string;
      width?: string | number;
      height?: string | number;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: YouTubePlayerEvent) => void;
        onStateChange?: (event: YouTubePlayerEvent) => void;
      };
    },
  ) => YouTubePlayerInstance;
  PlayerState?: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
    CUED: number;
  };
}

declare global {
  interface Window {
    YT?: YouTubeNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YouTubeNamespace> | null = null;

function loadYouTubeIframeApi(): Promise<YouTubeNamespace> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('YouTube IFrame API requer ambiente de navegador.'));
  }

  if (window.YT && typeof window.YT.Player === 'function') {
    return Promise.resolve(window.YT);
  }

  if (ytApiPromise) {
    return ytApiPromise;
  }

  ytApiPromise = new Promise<YouTubeNamespace>((resolve, reject) => {
    const previousReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof previousReady === 'function') {
        previousReady();
      }
      if (window.YT && typeof window.YT.Player === 'function') {
        resolve(window.YT);
      } else {
        reject(new Error('YouTube IFrame API carregada sem namespace YT.Player.'));
      }
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]',
    );
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => {
        ytApiPromise = null;
        reject(new Error('Falha ao carregar a API do YouTube.'));
      };
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

interface VslYouTubePlayerProps {
  videoUrl: string;
  title?: string;
}

export function VslYouTubePlayer({
  videoUrl,
  title = 'Apresentação CÓDIGO 27',
}: VslYouTubePlayerProps) {
  const videoId = useMemo(() => extractYouTubeVideoId(videoUrl), [videoUrl]);

  const mountHostRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YouTubePlayerInstance | null>(null);
  const isReadyRef = useRef(false);
  const pendingPlayRef = useRef(false);
  const mutedRef = useRef(false);

  const [playbackStage, setPlaybackStage] = useState<'idle' | 'active' | 'ended'>('idle');
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    mutedRef.current = isMuted;
  }, [isMuted]);

  const syncMetrics = useCallback(() => {
    const player = playerRef.current;
    if (!player || !isReadyRef.current) {
      return;
    }

    try {
      const nextDuration = player.getDuration();
      const nextTime = player.getCurrentTime();
      const ytMuted = player.isMuted();

      if (Number.isFinite(nextDuration) && nextDuration > 0) {
        setDuration(nextDuration);
      }
      if (Number.isFinite(nextTime) && nextTime >= 0) {
        setCurrentTime(nextTime);
      }
      if (typeof ytMuted === 'boolean' && ytMuted !== mutedRef.current) {
        mutedRef.current = ytMuted;
        setIsMuted(ytMuted);
      }
    } catch {
      // Ignora leituras transitórias durante destruição ou troca de estado
    }
  }, []);

  useEffect(() => {
    if (!videoId) {
      return;
    }

    let cancelled = false;
    const hostEl = mountHostRef.current;
    if (!hostEl) {
      return;
    }

    isReadyRef.current = false;
    setLoadFailed(false);

    void loadYouTubeIframeApi()
      .then((YT) => {
        if (cancelled || !hostEl) {
          return;
        }

        hostEl.innerHTML = '';
        const targetNode = document.createElement('div');
        targetNode.className = 'h-full w-full';
        hostEl.appendChild(targetNode);

        const player = new YT.Player(targetNode, {
          videoId,
          host: 'https://www.youtube.com',
          width: '100%',
          height: '100%',
          playerVars: {
            autoplay: 0,
            controls: 1,
            rel: 0,
            playsinline: 1,
            modestbranding: 1,
            fs: 1,
            iv_load_policy: 3,
            enablejsapi: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              if (cancelled) {
                return;
              }
              playerRef.current = event.target;
              isReadyRef.current = true;

              const total = event.target.getDuration();
              if (Number.isFinite(total) && total > 0) {
                setDuration(total);
              }

              if (mutedRef.current) {
                event.target.mute();
              } else {
                event.target.unMute();
              }

              if (pendingPlayRef.current) {
                pendingPlayRef.current = false;
                setPlaybackStage('active');
                event.target.playVideo();
              }
            },
            onStateChange: (event) => {
              if (cancelled) {
                return;
              }
              const endedCode = YT.PlayerState?.ENDED ?? 0;
              const playingCode = YT.PlayerState?.PLAYING ?? 1;

              if (event.data === playingCode) {
                setPlaybackStage('active');
                syncMetrics();
              } else if (event.data === endedCode) {
                syncMetrics();
                const finalDuration = playerRef.current?.getDuration() ?? 0;
                if (Number.isFinite(finalDuration) && finalDuration > 0) {
                  setDuration(finalDuration);
                  setCurrentTime(finalDuration);
                }
                setPlaybackStage('ended');
              }
            },
          },
        });

        playerRef.current = player;
      })
      .catch(() => {
        if (!cancelled) {
          setLoadFailed(true);
        }
      });

    return () => {
      cancelled = true;
      isReadyRef.current = false;
      pendingPlayRef.current = false;
      try {
        playerRef.current?.destroy();
      } catch {
        // Ignora erro caso o iframe já tenha sido removido
      }
      playerRef.current = null;
      if (hostEl) {
        hostEl.innerHTML = '';
      }
    };
  }, [videoId, syncMetrics]);

  useEffect(() => {
    if (playbackStage !== 'active') {
      return;
    }

    syncMetrics();
    const intervalId = window.setInterval(syncMetrics, 250);
    return () => window.clearInterval(intervalId);
  }, [playbackStage, syncMetrics]);

  const handlePlayStart = () => {
    setPlaybackStage('active');
    const player = playerRef.current;

    if (!player || !isReadyRef.current) {
      pendingPlayRef.current = true;
      return;
    }

    try {
      if (mutedRef.current) {
        player.mute();
      } else {
        player.unMute();
      }

      if (playbackStage === 'ended') {
        setCurrentTime(0);
        player.seekTo(0, true);
      }

      player.playVideo();
    } catch {
      pendingPlayRef.current = true;
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !mutedRef.current;
    mutedRef.current = nextMuted;
    setIsMuted(nextMuted);

    const player = playerRef.current;
    if (player && isReadyRef.current) {
      try {
        if (nextMuted) {
          player.mute();
        } else {
          player.unMute();
        }
      } catch {
        // Estado local permanece atualizado até a prontidão do player
      }
    }
  };

  if (!videoId) {
    return null;
  }

  const progressPercent = computeProgressPercent(currentTime, duration);
  const thumbnailUrl = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  return (
    <div
      data-testid="vsl-player-container"
      className="mx-auto w-full overflow-hidden rounded-2xl border border-[#168BFF]/55 bg-[#03060D] shadow-[0_0_52px_rgba(22,139,255,0.22)]"
    >
      {/* Palco 16:9 oficial do YouTube — sem bloqueios sobre os elementos obrigatórios durante a reprodução */}
      <div className="relative aspect-video w-full bg-black">
        <div
          ref={mountHostRef}
          aria-label={title}
          className="h-full w-full"
        />

        {playbackStage === 'idle' && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#03060D]">
            <img
              src={thumbnailUrl}
              alt={title}
              loading="eager"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover opacity-35 select-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(22,139,255,0.24)_0%,rgba(5,7,13,0.82)_65%,#03060D_100%)]"
            />
            <button
              type="button"
              onClick={handlePlayStart}
              aria-label="Assistir apresentação do CÓDIGO 27"
              className="relative z-10 flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full border border-[#7CC4FF]/80 bg-[#168BFF]/28 text-white shadow-[0_0_40px_rgba(22,139,255,0.65),inset_0_0_18px_rgba(124,196,255,0.35)] transition-transform duration-200 hover:scale-105 hover:bg-[#168BFF]/40 cursor-pointer"
            >
              <Play
                className="h-7 w-7 sm:h-8 sm:w-8 translate-x-0.5 fill-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]"
                aria-hidden="true"
              />
            </button>
          </div>
        )}

        {playbackStage === 'ended' && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#03060D]/90 px-4 text-center backdrop-blur-[2px]">
            <button
              type="button"
              onClick={handlePlayStart}
              aria-label="Assistir novamente a apresentação do CÓDIGO 27"
              className="flex flex-col items-center gap-3 cursor-pointer group"
            >
              <span className="flex h-16 w-16 sm:h-18 sm:w-18 items-center justify-center rounded-full border border-[#7CC4FF]/80 bg-[#168BFF]/28 text-white shadow-[0_0_36px_rgba(22,139,255,0.65)] transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#168BFF]/40">
                <RotateCcw className="h-7 w-7 text-white" aria-hidden="true" />
              </span>
              <span className="font-display text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-white drop-shadow-[0_0_12px_rgba(22,139,255,0.6)]">
                Assistir novamente
              </span>
            </button>
          </div>
        )}

        {loadFailed && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#03060D]/95 p-4 text-center">
            <p className="text-xs sm:text-sm text-[#C4CDD9]">
              Não foi possível carregar o player do YouTube neste momento. Verifique sua conexão e recarregue a página.
            </p>
          </div>
        )}
      </div>

      {/* Barra inferior integrada: som, progresso luminoso azul em degradê e tempo real */}
      <div className="flex items-center gap-3 sm:gap-4 border-t border-[#168BFF]/25 bg-[#04070E] px-3 py-2.5 sm:px-4 sm:py-3">
        <button
          type="button"
          onClick={handleToggleMute}
          aria-label={isMuted ? 'Ativar som' : 'Desativar som'}
          aria-pressed={!isMuted}
          className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-white/12 bg-white/5 px-2.5 text-[0.7rem] sm:text-xs font-semibold text-white/90 transition-colors hover:border-[#168BFF]/60 hover:text-[#7CC4FF] cursor-pointer"
        >
          {isMuted ? (
            <VolumeX className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
          ) : (
            <Volume2 className="h-4 w-4 text-[#168BFF]" aria-hidden="true" />
          )}
          <span className="hidden sm:inline">{isMuted ? 'Ativar som' : 'Som ativo'}</span>
        </button>

        <progress
          value={progressPercent}
          max={100}
          aria-label="Progresso da apresentação"
          className="vsl-progress w-full flex-1"
        />

        <span
          data-testid="vsl-time-indicator"
          className="shrink-0 font-mono text-[0.7rem] sm:text-xs font-medium tabular-nums text-[#C4CDD9]"
        >
          {formatVideoTime(currentTime)} / {formatVideoTime(duration)}
        </span>
      </div>
    </div>
  );
}
