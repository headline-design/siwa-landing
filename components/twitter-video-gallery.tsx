"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
} from "@/components/ui/dialog";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { Tweet as TweetProps } from "react-tweet/api";
import Tweet from "./ui/tweet";

interface TweetPropsPlus extends TweetProps {
    customThumb?: string;
    }

interface TwitterVideoGalleryProps {
  tweets: TweetPropsPlus[];
}

export function TwitterVideoGallery({ tweets }: TwitterVideoGalleryProps) {
  const [selectedTweet, setSelectedTweet] = useState<TweetProps | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const getThumbnail = (tweet) => {
    if (tweet?.customThumb) {
      return tweet?.customThumb;
    } else if (!tweet?.customThumb && tweet?.video) {
      const media = tweet.video.poster;
      if (media) {
        return media;
      }
      return "/placeholder.svg?height=300&width=400";
    }
  };

  return (
    <section className="py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tweets.map((tweet) => (
            <Dialog key={tweet.id_str} open={isOpen} onOpenChange={setIsOpen}>
              <DialogTrigger asChild>
                <motion.div
                  className="group/panel relative rounded-xl p-px bg-surface-75 bg-gradient-to-b from-border to-border/50 dark:to-surface-100 transition-all hover:shadow-md flex items-center justify-center hover:bg-none hover:!bg-border-stronger cursor-pointer"
                  onClick={() => setSelectedTweet(tweet)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="relative z-10 w-full h-full rounded-[11px] overflow-hidden text-foreground-light bg-surface-75">
                    <div className="relative w-full aspect-video">
                      <Image
                        src={getThumbnail(tweet)}
                        alt={tweet.text}
                        layout="fill"
                        objectFit="cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-4 flex flex-col gap-1">
                        <h4 className="text-white text-sm font-semibold truncate">
                          {tweet.user.name}
                        </h4>
                        <p className="text-xs text-white/80 line-clamp-2">
                          {tweet.text}
                        </p>
                      </div>
                    </div>
                    <div className="p-3 flex justify-end border-t border-muted">
                      <button className="relative justify-center cursor-pointer inline-flex items-center space-x-2 text-center font-regular ease-out duration-200 rounded-md outline-none transition-all outline-0 focus-visible:outline-4 focus-visible:outline-offset-1 text-foreground-lighter text-xs px-2.5 py-1 h-[26px] group overflow-hidden !bg-transparent !p-0">
                        <span className="truncate">View Tweet</span>
                        <div className="relative w-3.5 h-3.5 flex items-center justify-center">
                          <ArrowUpRight className="absolute w-3.5 h-3.5 inset-0 transition-transform duration-200 translate-x-0 translate-y-0 group-hover:translate-x-6 group-hover:-translate-y-6" />
                          <ArrowUpRight className="absolute w-3.5 h-3.5 inset-0 transition-transform duration-200 -translate-x-6 translate-y-6 group-hover:translate-x-0 group-hover:-translate-y-0" />
                        </div>
                      </button>
                    </div>
                  </div>
                </motion.div>
              </DialogTrigger>
              <AnimatePresence>
                {isOpen && (
                  <DialogContent className="sm:max-w-[700px] p-0 bg-surface-75 rounded-xl overflow-hidden border-none">
                    <VisuallyHidden>
                      <DialogTitle>{selectedTweet?.text}</DialogTitle>
                    </VisuallyHidden>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="relative"
                    >
                      <button
                        onClick={() => setIsOpen(false)}
                        className="absolute top-2 right-2 p-1 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white z-20"
                        aria-label="Close"
                      >
                        <X size={16} />
                      </button>
                      <Tweet data={selectedTweet} />
                    </motion.div>
                  </DialogContent>
                )}
              </AnimatePresence>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
}
