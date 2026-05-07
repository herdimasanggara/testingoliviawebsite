/* =========================================================
EDIT HERE: Add / remove / edit projects.

Each project has:
  - title, year           (shown on hover and in the detail view)
  - thumb                 (square image used in the grid)
  - blurb                 (array of paragraphs — text on left of detail view)
  - images                (images shown in the carousel on the right)

THREE WAYS TO ADD AN IMAGE — each field just needs a URL or path:

  1) A hosted image (from postimages, imgur, Google Drive link, etc.):
     thumb: "https://i.postimg.cc/abc123/my-project.jpg",

  2) A local file (put your images in a folder next to this HTML file):
     thumb: "images/project1-thumb.jpg",

  3) A labeled placeholder while you're still working on it:
     thumb: placeholder("Thumbnail 1", "square"),

You can freely mix all three. Examples of each are below.
========================================================= */
const PROJECTS = [
// ---- Example 1: uses real images from a URL (like what postimages would give you) ----
{
 title: "Photography Project",
 year: "2025",
 thumb: "https://picsum.photos/seed/editorial-thumb/600/600",
 blurb: [
   "A magazine spread exploring modern typography and grid systems. The brief called for a layout that felt editorial and considered while still being approachable.",
   "I focused on hierarchy, pacing, and the interplay between type and image across a 12-page section."
 ],
 images: [
   "https://picsum.photos/seed/editorial-1/900/675",
   "https://picsum.photos/seed/editorial-2/900/675",
   "https://picsum.photos/seed/editorial-3/900/675",
   "https://picsum.photos/seed/editorial-4/900/675"
 ]
},

// ---- Example 2: also uses real images, fewer carousel slides ----
{
 title: "Brand Identity",
 year: "2025",
 thumb: "https://picsum.photos/seed/brand-thumb/600/600",
 blurb: [
   "A full identity system for a small independent café — logo, signage, menu system, and packaging.",
   "The visual language draws from mid-century café culture and the warmth of handwritten menus."
 ],
 images: [
   "https://picsum.photos/seed/brand-1/900/675",
   "https://picsum.photos/seed/brand-2/900/675",
   "https://picsum.photos/seed/brand-3/900/675"
 ]
},

// ---- Example 3: also uses real images ----
{
 title: "Poster Series",
 year: "2024",
 thumb: "https://picsum.photos/seed/poster-thumb/600/600",
 blurb: [
   "A series of four posters promoting a campus lecture series on design and ecology.",
   "Each poster uses the same grid and typographic system but leans into a different visual metaphor."
 ],
 images: [
   "https://picsum.photos/seed/poster-1/900/675",
   "https://picsum.photos/seed/poster-2/900/675",
   "https://picsum.photos/seed/poster-3/900/675",
   "https://picsum.photos/seed/poster-4/900/675",
   "https://picsum.photos/seed/poster-5/900/675"
 ]
},

// ---- Example 4: placeholder (no images yet — work in progress) ----
{
 title: "[Project Title 4]",
 year: "[Year]",
 thumb: placeholder("Thumbnail 4", "square"),
 blurb: ["[Write your project description here.]"],
 images: [
   placeholder("Project 4 — Image 1", "wide"),
   placeholder("Project 4 — Image 2", "wide")
 ]
},

// ---- Example 5: placeholder ----
{
 title: "[Project Title 5]",
 year: "[Year]",
 thumb: placeholder("Thumbnail 5", "square"),
 blurb: ["[Write your project description here.]"],
 images: [
   placeholder("Project 5 — Image 1", "wide"),
   placeholder("Project 5 — Image 2", "wide"),
   placeholder("Project 5 — Image 3", "wide")
 ]
},

// ---- Example 6: placeholder ----
{
 title: "[Project Title 6]",
 year: "[Year]",
 thumb: placeholder("Thumbnail 6", "square"),
 blurb: ["[Write your project description here.]"],
 images: [
   placeholder("Project 6 — Image 1", "wide"),
   placeholder("Project 6 — Image 2", "wide")
 ]
},

];