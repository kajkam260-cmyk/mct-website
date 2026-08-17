# MCT Department Website — Web Engineering Final Project

**Department of Multimedia & Creative Technology (MCT), Daffodil International University**

## How to run
No build step or server required. Unzip the folder and open `index.html` in any
modern browser (Chrome, Edge, Firefox). All pages link to each other with
relative paths, so keep the folder structure intact.

Images and faculty photos are loaded from external sources (Picsum placeholder
photography + DIU's official faculty photo server), so an internet connection
is needed to see them. Google Fonts are also loaded from Google's CDN.

## Folder structure
```
mct-website/
├── index.html        Home
├── about.html         About Us (history, vision, mission)
├── courses.html       Courses (catalog, specializations, fees)
├── faculty.html        Faculty (roster + live search)
├── success.html         Success Stories (facilities, alumni, testimonials)
├── gallery.html          Best Works / Gallery
├── news.html               News & Events (+ bonus blog section)
├── contact.html              Contact (form + Google Map)
├── css/
│   └── style.css       Single shared stylesheet (commented, sectioned)
├── js/
│   └── script.js        Single shared script (commented, sectioned)
├── images/               (placeholder — see note below)
└── README.md
```

## Notes on data accuracy
Department facts (specializations, credit structure, elective course codes,
tuition figures, faculty names/photos/designations) were sourced from DIU's
official public pages (daffodilvarsity.edu.bd, mct.daffodilvarsity.edu.bd,
faculty.daffodilvarsity.edu.bd) at the time of writing. Clearly-marked
placeholder content (student testimonials, blog posts, gallery captions,
alumni photos) should be replaced with real material collected from the
department before final submission — each placeholder section says so in
the page itself.

## Technologies used
- HTML5, CSS3 (custom properties, Grid, Flexbox, no framework)
- Vanilla JavaScript (no framework/library) — navigation, scroll reveal,
  hero slideshow, live search/filter, form validation
- Google Fonts (Bebas Neue, Inter, IBM Plex Mono, Caveat)
