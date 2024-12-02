import { getTweet, Tweet } from "react-tweet/api";
import { redis } from "./upstash";

interface ExtendedTweet extends Tweet {
  customThumb?: string;
}

const customThumbs = {
  "1863664942039089163": "/_static/siwa_thumb.png",
};

const attachCustomThumb = (tweet: ExtendedTweet) => {
  if (customThumbs[tweet.id_str]) {
    tweet.customThumb = customThumbs[tweet.id_str];
  }
  return tweet;
}

export async function getAndCacheTweet(id: string): Promise<Tweet | null> {
  try {
    const tweet = await getTweet(id);
    // if tweet is null or tweet is an empty object
    if (!tweet || Object.keys(tweet).length === 0) {
      throw new Error("Tweet not found");
    }
    const extendedTweet = attachCustomThumb(tweet);
    // cache the tweet
    await redis.set(`tweet:${id}`, JSON.stringify(extendedTweet));
    return extendedTweet;
  } catch (error) {
    // check if the tweet is cached
    const cachedTweet = (await redis.get(`tweet:${id}`)) as Tweet | null;
    return cachedTweet;
  }
}
