"use client";

import React, { useState, useRef, useEffect } from "react";
import { cn, nFormatter, truncate } from "@/lib/utils";
import { enrichTweet } from "react-tweet";
import { Tweet as TweetData } from "react-tweet/api";
import {
  Play,
  Pause,
  Expand,
  Minimize,
  Volume2,
  VolumeX,
  Share2,
  ArrowUpRight,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

interface VideoVariant {
  src: string;
  type: string;
}

export default function EnhancedVideoTweet({
  data,
  className,
}: {
  data: TweetData | null;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateTime = () => setCurrentTime(video.currentTime);
    const updateDuration = () => setDuration(video.duration);
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    video.addEventListener("timeupdate", updateTime);
    video.addEventListener("loadedmetadata", updateDuration);
    video.addEventListener("play", handlePlay);
    video.addEventListener("pause", handlePause);

    return () => {
      video.removeEventListener("timeupdate", updateTime);
      video.removeEventListener("loadedmetadata", updateDuration);
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("pause", handlePause);
    };
  }, []);

  if (!data) {
    return (
      <div className={cn("flex items-center justify-center h-full", className)}>
        <p className="text-sm text-foreground-lighter">
          There was an error loading this tweet.
        </p>
      </div>
    );
  }

  const enrichedData = enrichTweet(data);
  const { url, text, user, video } = enrichedData;

  const getBestVideoVariant = (variants: VideoVariant[]) => {
    const mp4Variants = variants.filter((v) => v.type === "video/mp4");
    if (mp4Variants.length === 0) return variants[0];
    return mp4Variants.sort((a, b) => {
      const getResolution = (src: string) => {
        const match = src.match(/\/(\d+)x(\d+)\//);
        return match ? parseInt(match[1]) * parseInt(match[2]) : 0;
      };
      return getResolution(b.src) - getResolution(a.src);
    })[0];
  };

  const bestVideoVariant = video ? getBestVideoVariant(video.variants) : null;

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
    }
  };

  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (!isFullscreen) {
        if (videoRef.current.requestFullscreen) {
          videoRef.current.requestFullscreen();
        }
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen();
        }
      }
      setIsFullscreen(!isFullscreen);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (videoRef.current && progressRef.current) {
      const rect = progressRef.current.getBoundingClientRect();
      const pos = (e.clientX - rect.left) / rect.width;
      videoRef.current.currentTime = pos * videoRef.current.duration;
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  return (
    <div
      className={cn("flex flex-col bg-surface-75 text-foreground", className)}
    >
      <div
        className="relative bg-black"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        {bestVideoVariant && (
          <video
            ref={videoRef}
            className="w-full h-auto"
            src={bestVideoVariant.src}
            poster={video?.poster}
            playsInline
            onClick={togglePlay}
            muted={isMuted}
          />
        )}
        <div
          className={cn(
            "absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 transition-opacity duration-300",
            isPlaying && !isHovering ? "opacity-0" : "opacity-100"
          )}
        >
          <button
            onClick={togglePlay}
            className="text-white hover:text-gray-200 focus:outline-none transition-transform duration-150 transform hover:scale-110"
            aria-label={isPlaying ? "Pause video" : "Play video"}
          >
            {isPlaying ? <Pause size={36} /> : <Play size={36} />}
          </button>
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent px-2 py-1">
          <div
            ref={progressRef}
            className="bg-surface-300 h-1 w-full rounded-full cursor-pointer"
            onClick={handleProgressClick}
          >
            <div
              className="bg-foreground h-1 rounded-full"
              style={{ width: `${(currentTime / duration) * 100}%` }}
            ></div>
          </div>
          <div className="flex justify-between items-center mt-1 text-xs text-foreground-lighter">
            <div className="flex items-center space-x-2">
              <button
                onClick={togglePlay}
                className="text-white hover:text-gray-200 focus:outline-none"
                aria-label={isPlaying ? "Pause video" : "Play video"}
              >
                {isPlaying ? <Pause size={16} /> : <Play size={16} />}
              </button>
              <button
                onClick={toggleMute}
                className="text-white hover:text-gray-200 focus:outline-none"
                aria-label={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
              <span>
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                className="text-white p-1 h-auto"
              >
                <Share2 size={16} />
              </Button>
              <button
                onClick={toggleFullscreen}
                className="text-white hover:text-gray-200 focus:outline-none"
                aria-label={
                  isFullscreen ? "Exit fullscreen" : "Enter fullscreen"
                }
              >
                {isFullscreen ? <Minimize size={16} /> : <Expand size={16} />}
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="p-5 flex flex-col gap-2 border-t border-muted">
        <div className="flex items-start justify-between">
          <h4 className="text-foreground text-lg">{truncate(text, 100)}</h4>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Avatar className="w-8 h-8">
              <AvatarImage src={user.profile_image_url_https} alt={user.name} />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-semibold text-foreground">
                {user.name}
              </p>
              <p className="text-xs text-foreground-lighter">
                @{user.screen_name}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="text-xs h-7 px-2 text-foreground-lighter group"
            asChild
          >
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center"
            >
              <span className="mr-1">View on Twitter</span>
              <div className="relative w-3.5 h-3.5 flex items-center justify-center overflow-hidden">
                          <ArrowUpRight className="absolute w-3.5 h-3.5 inset-0 transition-transform duration-200 translate-x-0 translate-y-0 group-hover:translate-x-6 group-hover:-translate-y-6" />
                          <ArrowUpRight className="absolute w-3.5 h-3.5 inset-0 transition-transform duration-200 -translate-x-6 translate-y-6 group-hover:translate-x-0 group-hover:-translate-y-0" />
                        </div>
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
