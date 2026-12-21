import ShareButton from "@/components/atom/ShareButton";
import WishlistButton from "@/components/atom/WishlistButton";
import { buttonVariants } from "@/components/ui/button";
import { API_BASE_URL, ENDPOINT } from "@/lib/api.server";
import { FilmIcon } from "lucide-react";
import Link from "next/link";
import React from "react";

// Returns the first video for a movie, or null when there is no id,
// the API fails, or the movie has no videos.
async function getMovieVideo(id) {
  if (!id) return null;

  try {
    const response = await fetch(
      `${API_BASE_URL}${ENDPOINT.getMovieDetails(id)}`,
      { cache: "no-store" },
    );
    if (!response.ok) throw new Error(`API returned ${response.status}`);

    const details = await response.json();
    return details?.data?.results?.[0] || null;
  } catch (err) {
    console.error("Movie Watch Page Error:", err);
    return null;
  }
}

const page = async ({ searchParams }) => {
  const { id, poster_path } = await searchParams;
  const video = await getMovieVideo(id);

  if (!video?.key) {
    return (
      <div className="w-full h-[60vh] flex flex-col gap-4 items-center justify-center text-slate-400">
        <FilmIcon className="w-[100px] h-[100px]" />
        <p>Uh Oh! Video is unavailable.</p>
        <Link href={"/"} className={buttonVariants()}>
          Take me Home
        </Link>
      </div>
    );
  }

  const name = video.name || "Untitled";

  return (
    <div className="mt-20">
      <iframe
        className="w-full aspect-video lg:h-[78vh]"
        src={`https://www.youtube.com/embed/${video.key}`}
        title={name}
        allowFullScreen
      />
      <div className="flex flex-wrap gap-4 px-4 lg:px-10 py-8 items-center">
        <h1 className="text-2xl font-bold">{name}</h1>
        <WishlistButton
          wishlist={{ id, poster_path, name, media_type: "movie" }}
        />
        <ShareButton />
      </div>
    </div>
  );
};

export default page;
