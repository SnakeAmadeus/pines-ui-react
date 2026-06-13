import { useEffect, useRef, useState, type HTMLAttributes } from 'react';
import { cx } from '../internal/cx';
import './PinesUIVideo.scss';

export interface VideoSources {
  mp4?: string;
  webm?: string;
  ogg?: string;
}

export interface VideoProps extends HTMLAttributes<HTMLDivElement> {
  sources: VideoSources;
  poster?: string;
  /** ms of inactivity before the controls fade out during playback. */
  autoHideControlsDelay?: number;
}

function formatTime(timeInSeconds: number) {
  const result = new Date(Math.max(0, timeInSeconds) * 1000).toISOString().substring(11, 19);
  return `${result.substring(3, 5)}:${result.substring(6, 8)}`;
}

/**
 * A custom video player with auto-hiding controls, volume, seek, and fullscreen.
 *
 * @example
 * ```tsx
 * <Video
 *   sources={{ mp4: '/video.mp4', webm: '/video.webm' }}
 *   poster="/poster.jpg"
 *   autoHideControlsDelay={3000}
 * />
 * ```
 */
export function Video({
  sources,
  poster,
  autoHideControlsDelay = 3000,
  className,
  ...rest
}: VideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<HTMLVideoElement>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const volumeBeforeMute = useRef(1);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => () => clearTimeout(hideTimer.current), []);

  const resetControlsTimeout = () => {
    setControlsVisible(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setControlsVisible(false), autoHideControlsDelay);
  };

  const togglePlay = () => {
    const player = playerRef.current;
    if (!player) return;
    if (player.paused || player.ended) {
      setPlaying(true);
      setStarted(true);
      player.play();
      resetControlsTimeout();
    } else {
      player.pause();
      setPlaying(false);
      setControlsVisible(true);
      clearTimeout(hideTimer.current);
    }
  };

  const toggleMute = () => {
    const player = playerRef.current;
    if (!player) return;
    const next = !muted;
    setMuted(next);
    player.muted = next;
    if (next) {
      volumeBeforeMute.current = volume;
      setVolume(0);
    } else {
      setVolume(volumeBeforeMute.current);
    }
  };

  const updateVolume = (next: number) => {
    const player = playerRef.current;
    setVolume(next);
    if (player) {
      player.volume = next;
      player.muted = next === 0;
    }
    setMuted(next === 0);
  };

  const seek = (time: number) => {
    const player = playerRef.current;
    if (!player) return;
    player.currentTime = time;
    setCurrentTime(time);
  };

  const toggleFullscreen = () => {
    if (document.fullscreenElement !== null) {
      document.exitFullscreen();
    } else {
      containerRef.current?.requestFullscreen();
    }
  };

  return (
    <div
      ref={containerRef}
      className={cx('pines-video', className)}
      onMouseMove={() => {
        if (playing) resetControlsTimeout();
        else {
          setControlsVisible(true);
          clearTimeout(hideTimer.current);
        }
      }}
      {...rest}
    >
      <video
        ref={playerRef}
        className="pines-video__player"
        poster={poster}
        preload="metadata"
        playsInline
        onClick={togglePlay}
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration);
          setReady(true);
        }}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onEnded={() => {
          setPlaying(false);
          setStarted(false);
          if (playerRef.current) playerRef.current.currentTime = 0;
        }}
      >
        {sources.mp4 && <source src={sources.mp4} type="video/mp4" />}
        {sources.webm && <source src={sources.webm} type="video/webm" />}
        {sources.ogg && <source src={sources.ogg} type="video/ogg" />}
      </video>

      {/* big center play button before playback starts */}
      {ready && !started && (
        <div className="pines-video__overlay" onClick={togglePlay}>
          <button type="button" aria-label="Play" className="pines-video__big-play">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        </div>
      )}

      <div
        className={cx(
          'pines-video__controls',
          (controlsVisible || !playing) && started && 'pines-video__controls--visible',
          !started && 'pines-video__controls--hidden',
        )}
      >
        <div className="pines-video__gradient pines-video__gradient--top" />
        <div className="pines-video__gradient pines-video__gradient--bottom" />

        {/* top bar: volume + fullscreen */}
        <div className="pines-video__top-bar">
          <div className="pines-video__top-right">
            <div className="pines-video__volume-group">
              <button type="button" aria-label={muted ? 'Unmute' : 'Mute'} className="pines-video__icon-button" onClick={toggleMute}>
                {muted || volume === 0 ? (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <line x1="23" y1="9" x2="17" y2="15" />
                    <line x1="17" y1="9" x2="23" y2="15" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                  </svg>
                )}
              </button>
              <input
                type="range"
                aria-label="Volume"
                className="pines-video__volume"
                min={0}
                max={1}
                step={0.01}
                value={volume}
                onChange={(e) => updateVolume(Number(e.target.value))}
              />
            </div>
            <button type="button" aria-label="Fullscreen" className="pines-video__icon-button pines-video__icon-button--lg" onClick={toggleFullscreen}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
              </svg>
            </button>
          </div>
        </div>

        {/* bottom bar: play/pause, timeline, time */}
        <div className="pines-video__bottom-bar">
          <button
            type="button"
            aria-label={playing ? 'Pause' : 'Play'}
            className="pines-video__icon-button pines-video__icon-button--lg"
            onClick={togglePlay}
          >
            {playing ? (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>
          <input
            type="range"
            aria-label="Seek"
            className="pines-video__timeline"
            min={0}
            max={duration || 0}
            step="any"
            value={currentTime}
            onChange={(e) => seek(Number(e.target.value))}
          />
          <div className="pines-video__time">
            <span>{formatTime(currentTime)}</span>
            <span className="pines-video__time-sep">/</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
