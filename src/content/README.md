# Content

[Back to the project README](../../README.md)

## Profile

Edit [site.json](site.json). Set `name` and optionally add `headline`, `bio`, `portrait`, `cv`, and `links`. A portrait takes `src`, `alt`, and an optional `caption`. A CV takes a URL or a path such as `/media/cv.pdf`.

## Projects and publications

Copy the draft example in [projects](projects/) or [publications](publications/). Rename the file to a short, lowercase, hyphenated name. The filename becomes the page address, so keep it stable after publishing.

Each entry needs a `title`. Add a `description`, `year`, or `cover` as desired. Covers use the same fields as a portrait. Publications sort by year. Projects sort by optional `importance` (lower first), then by year and title. Add `authors`, `venue`, `doi`, and `selected` to publications as needed. Set `selected` to show a publication on the homepage. Set `draft` to `false` to publish. Sections with no published entries stay hidden.

Put local files in `public/media/` and refer to them with paths beginning with `/media/`. The `blocks` array displays in order. The optional `references` array can hold any number of HTTP or HTTPS links with a label and URL.

```json
{
  "title": "Example project",
  "description": "A short overview for the homepage.",
  "draft": true,
  "blocks": [
    { "type": "heading", "text": "Results" },
    { "type": "text", "text": "Summarize the outcome and how you measured it." },
    { "type": "photo", "src": "/media/prototype.jpg", "alt": "Prototype on a test bench" },
    { "type": "video", "src": "/media/demo.mp4", "title": "Prototype demonstration", "captions": "/media/demo.vtt" }
  ],
  "references": [
    { "label": "arXiv preprint", "url": "https://arxiv.org/" }
  ]
}
```

Video blocks accept YouTube and Vimeo watch or embed URLs, and direct MP4, WebM, or Ogg video file URLs. Other video URLs appear as links. Embedded videos always have an open link in case playback is restricted. Add a WebVTT captions file to a direct video when available. Run `yarn build` to validate content before publishing. Field rules live in [content.config.ts](../content.config.ts) and [portfolio.ts](../schemas/portfolio.ts).
