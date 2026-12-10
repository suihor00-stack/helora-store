import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';

export type StoneVideoSource = {
  webm?: string;
  mp4?: string;
  poster?: string;
};

export type StoneMediaItem =
  | { kind: 'image'; label: string; src: string }
  | { kind: 'video'; label: string; video: StoneVideoSource };

export function hasStoneVideoSource(video?: StoneVideoSource) {
  return Boolean(video?.webm || video?.mp4);
}

function useCanHover() {
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setCanHover(mediaQuery.matches);
    update();
    mediaQuery.addEventListener('change', update);
    return () => mediaQuery.removeEventListener('change', update);
  }, []);

  return canHover;
}

function VideoSources({ video }: { video: StoneVideoSource }) {
  return <>
    {video.webm && <source src={video.webm} type="video/webm" />}
    {video.mp4 && <source src={video.mp4} type="video/mp4" />}
  </>;
}

function PlayMark({ paused = false }: { paused?: boolean }) {
  return <span className="stone-play-mark" aria-hidden="true">
    {paused ? <Pause size={10} fill="currentColor" /> : <Play size={10} fill="currentColor" />}
  </span>;
}

export function StoneCardMedia({
  name,
  image,
  secondaryImage,
  video,
  onOpen,
  testId,
}: {
  name: string;
  image: string;
  secondaryImage: string;
  video?: StoneVideoSource;
  onOpen: () => void;
  testId: string;
}) {
  const canHover = useCanHover();
  const [hovered, setHovered] = useState(false);
  const [mobilePlaying, setMobilePlaying] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasVideo = hasStoneVideoSource(video);
  const videoActive = hasVideo && !videoFailed && (canHover ? hovered : mobilePlaying);

  useEffect(() => {
    if (!videoActive || !videoRef.current) return;
    videoRef.current.play().catch(() => setVideoFailed(true));
  }, [videoActive]);

  useEffect(() => {
    setMobilePlaying(false);
    setVideoFailed(false);
  }, [video]);

  return <div
    className={`loose-card-media ${videoActive ? 'is-video-active' : ''}`}
    onMouseEnter={() => canHover && hasVideo && setHovered(true)}
    onMouseLeave={() => canHover && setHovered(false)}
  >
    <button
      className="loose-card-open"
      type="button"
      onClick={onOpen}
      data-testid={`button-view-stone-${testId}`}
      aria-label={`View ${name}`}
    >
      <img className="loose-card-primary" src={image} alt={`${name} front view`} loading="lazy" />
      <img className="loose-card-secondary" src={secondaryImage} alt="" aria-hidden="true" loading="lazy" />
      {videoActive && video && (
        <video
          ref={videoRef}
          className="loose-card-video"
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          poster={video.poster ?? image}
          onError={() => setVideoFailed(true)}
          aria-label={`${name} rotating video preview`}
        >
          <VideoSources video={video} />
        </video>
      )}
      <span className="loose-view">View stone <ArrowRight size={14} /></span>
    </button>
    {hasVideo && (
      canHover
        ? <span className="stone-card-video-badge" title="Video available"><PlayMark /></span>
        : <button
            className="stone-card-video-badge"
            type="button"
            onClick={() => setMobilePlaying(current => !current)}
            aria-label={mobilePlaying ? `Pause ${name} video preview` : `Play ${name} video preview`}
            data-testid={`button-card-video-${testId}`}
          >
            <PlayMark paused={mobilePlaying} />
          </button>
    )}
  </div>;
}

export function StoneMediaGallery({
  stoneId,
  name,
  items,
  fallbackImage,
}: {
  stoneId: string;
  name: string;
  items: StoneMediaItem[];
  fallbackImage: string;
}) {
  const [activeMedia, setActiveMedia] = useState(0);
  const [videoPlaying, setVideoPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const selectedMedia = items[activeMedia] ?? items[0];

  useEffect(() => {
    setActiveMedia(0);
    setVideoPlaying(true);
    setMuted(true);
    setVideoFailed(false);
  }, [stoneId]);

  useEffect(() => {
    if (selectedMedia.kind !== 'video' || !videoRef.current || videoFailed) return;
    videoRef.current.play()
      .then(() => setVideoPlaying(true))
      .catch(() => setVideoPlaying(false));
  }, [selectedMedia, videoFailed]);

  const selectMedia = (index: number) => {
    setActiveMedia(index);
    setVideoPlaying(true);
    setMuted(true);
    setVideoFailed(false);
  };

  const togglePlayback = () => {
    const videoElement = videoRef.current;
    if (!videoElement) return;
    if (videoElement.paused) {
      videoElement.play().catch(() => setVideoPlaying(false));
    } else {
      videoElement.pause();
    }
  };

  return <>
    <div className="stone-main-media" data-testid={`media-gallery-${stoneId}`}>
      {selectedMedia.kind === 'video' && !videoFailed ? (
        <>
          <video
            ref={videoRef}
            autoPlay
            loop
            muted={muted}
            playsInline
            preload="none"
            poster={selectedMedia.video.poster ?? fallbackImage}
            onPlay={() => setVideoPlaying(true)}
            onPause={() => setVideoPlaying(false)}
            onError={() => setVideoFailed(true)}
            aria-label={`${name} rotating video`}
          >
            <VideoSources video={selectedMedia.video} />
          </video>
          <div className="stone-video-controls">
            <button
              type="button"
              onClick={() => setMuted(current => !current)}
              aria-label={muted ? 'Turn video sound on' : 'Mute video'}
              data-testid="button-toggle-stone-video-sound"
            >
              {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            </button>
            <button
              type="button"
              onClick={togglePlayback}
              aria-label={videoPlaying ? 'Pause stone video' : 'Play stone video'}
              data-testid="button-toggle-stone-video-playback"
            >
              {videoPlaying ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
            </button>
          </div>
        </>
      ) : (
        <img
          src={selectedMedia.kind === 'image' ? selectedMedia.src : selectedMedia.video.poster ?? fallbackImage}
          alt={`${name} ${selectedMedia.label.toLowerCase()} view`}
        />
      )}
    </div>
    <div className="stone-thumbs" aria-label={`${name} media`}>
      {items.map((item, index) => (
        <button
          key={`${item.kind}-${item.label}`}
          type="button"
          className={activeMedia === index ? 'selected' : ''}
          onClick={() => selectMedia(index)}
          aria-label={`Show ${item.label.toLowerCase()} ${item.kind}`}
          aria-pressed={activeMedia === index}
          data-testid={`button-media-${item.label.toLowerCase()}`}
        >
          <span className="stone-thumb-visual">
            <img
              src={item.kind === 'image' ? item.src : item.video.poster ?? fallbackImage}
              alt=""
              loading="lazy"
            />
            {item.kind === 'video' && <PlayMark />}
          </span>
          <span>{item.label}</span>
        </button>
      ))}
    </div>
  </>;
}