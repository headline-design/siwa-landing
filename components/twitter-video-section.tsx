import { TwitterVideoGallery } from "@/components/twitter-video-gallery";

export default function TwitterVideoGallerySection({ tweets }) {
  return (
    <div className="container mx-auto p-8">
      <div className="text-center flex flex-col items-center">
        <h3 className="text-4xl font-medium text-center mb-4">
          Featured Videos
        </h3>
        <p className="text-center text-muted-foreground p max-w-[300px] md:max-w-none mb-4">
          Check out the latest videos from our X account.
        </p>
      </div>
      <TwitterVideoGallery tweets={tweets} />
    </div>
  );
}
