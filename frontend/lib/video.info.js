// Titles and licence credits for the sample premium videos
const VIDEO_INFO = {
  "sintel-trailer": {
    title: "Sintel (Trailer)",
    credit: "© Blender Foundation | durian.blender.org",
  },
  "big-buck-bunny-trailer": {
    title: "Big Buck Bunny (Trailer)",
    credit: "© 2008 Blender Foundation | www.bigbuckbunny.org",
  },
};

export const LICENCE_URL = "https://creativecommons.org/licenses/by/3.0/";

export const getVideoInfo = (id) => VIDEO_INFO[id] || null;
