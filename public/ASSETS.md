# Assets

Only add your own work here. If a file is missing, the site shows a placeholder with the exact path it expects.

| Folder | What goes in it | Referenced from |
| --- | --- | --- |
| `images/work/<project-slug>/` | Project images and presentation mockups (`.jpg`). Covers, heroes and gallery items are named in `projects.ts` | `src/data/projects.ts` |
| `videos/work/<project-slug>/` | Project videos (`NN.mp4`) and their posters (`NN-poster.jpg`) | `src/data/projects.ts`, `src/data/lab.ts` |
| `images/about/portrait.jpg` | Your portrait (`1:1`) | `src/data/about.ts` |
| `cv/` | Your CV PDF | `contact.cv` in `src/config/site.ts` |

## Helpers in `projects.ts`

```ts
img("ayka-pillow-listings", "cover", "Alt text", "1/1")          // /images/work/ayka-pillow-listings/cover.jpg
series("nyko-festive-social", "post", 7, "NYKO post", "4/5")     // post-01.jpg … post-07.jpg
vid("ayka-ai-product-films", "05", "Alt text", "16/9")            // 05.mp4 + 05-poster.jpg
```

`aspect` is the file's real width/height (for example `"1829/860"`). It reserves space so the layout doesn't shift as images load.

## Recommended sizes

- Images: JPG, long edge **up to 2400px**, under ~800 KB. Next.js serves responsive AVIF/WebP automatically.
- Videos: MP4 (H.264), 720p–1080p, muted, under ~6 MB. Add a poster JPG taken from an early frame.
