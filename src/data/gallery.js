import kittyGif from "../assets/kitty.gif";
import roseImage from "../assets/Rose.jpg";

// Drop photos into src/assets/gallery and Vite will add them here automatically.
const galleryModules = import.meta.glob("../assets/gallery/*.{jpg,jpeg,png,webp,gif}", {
  eager: true,
  import: "default",
});

const toTitle = (path) => {
  const fileName = path.split("/").pop()?.replace(/\.[^.]+$/, "") ?? "Memory";

  return fileName
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
};

const folderImages = Object.entries(galleryModules).map(([path, source], index) => ({
  source,
  title: toTitle(path),
  caption: `Memory ${index + 1} from Venki and Kitty's first year.`,
}));

export const galleryImages = folderImages.length
  ? folderImages
  : [
      {
        source: roseImage,
        title: "For Kitty",
        caption: "A blooming promise from Venki.",
      },
      {
        source: kittyGif,
        title: "Sweet Kitty",
        caption: "A playful little smile for our anniversary.",
      },
      {
        source: roseImage,
        title: "Forever Blooming",
        caption: "One year complete, forever still opening.",
      },
    ];
