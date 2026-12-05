# Words by Sade asset manifest

Original artwork and all 13 reference screenshots are preserved in `design-assets/`, outside the public directory. The 10 supplied artwork files contain no visible embedded interface copy and no exact duplicate source files were found. The supplied portraits and the generated still life require client approval for publication. Previous stock gallery images are credited below. No reference screenshot is served by the page.

| Original filename or photo source | Source dimensions and bytes | Public derivative under `public/images/` | Served dimensions and bytes |
| --- | --- | --- | --- |
| `Hero-section.png` | 1671 x 941 / 2,120,367 B | `hero/hero-desktop-soft.webp` | 1671 x 941 / 76,790 B |
| `hero-section-mobile.png` | 941 x 1672 / 2,018,259 B | `hero/hero-mobile-soft.webp` | 941 x 1672 / 80,014 B |
| `about-desktop.png` | 1672 x 941 / 2,292,264 B | `about/about-desktop-soft.webp` | 1672 x 941 / 80,000 B |
| `about-mobile.png` | 941 x 1672 / 2,394,133 B | `about/about-mobile-soft.webp` | 941 x 1672 / 85,760 B |
| `professional-identity background.png` | 1672 x 941 / 1,499,519 B | `creativity/creativity-desktop.webp` | 1672 x 941 / 8,208 B |
| `professional-identity-mobile.png` | 941 x 1672 / 1,767,418 B | `creativity/creativity-mobile.webp` | 941 x 1672 / 12,172 B |
| `beyond-the-page-background.webp` | 3840 x 2160 / 571,900 B | `performance/performance-desktop-soft.webp` | 1920 x 1080 / 111,884 B |
| `beyond the page mobile.png` | 941 x 1672 / 1,988,151 B | `performance/performance-mobile-soft.webp` | 941 x 1672 / 114,718 B |
| `compunity and impact-desktop.png` | 1672 x 941 / 3,117,260 B | `community/community-desktop.webp` | 1672 x 941 / 378,112 B |
| `compunity and impact-mobile.png` | 941 x 1672 / 3,185,360 B | `community/community-mobile.webp` | 820 x 1457 / 240,282 B |
| [Christopher Politano](https://unsplash.com/photos/IGeYqbvc3GY) | 1600 x 812 / 146,728 B | `gallery/nature-valley.webp` | 1100 x 558 / 29,004 B |
| [Howard Walsh](https://unsplash.com/photos/kfdnk0X6bG4) | 1600 x 1067 / 524,782 B | `gallery/coastal-village.webp` | 1100 x 734 / 176,324 B |
| [Eric Prouzet](https://unsplash.com/photos/3efIpfjymDM) | 1600 x 1067 / 628,218 B | `gallery/culture-pottery.webp` | 1100 x 734 / 232,936 B |
| [Inga Gaile](https://unsplash.com/photos/uxuVZaIpZII) | 1600 x 2400 / 531,008 B | `gallery/nature-wildflowers.webp` | 1100 x 1650 / 153,858 B |
| [Yunus Tuğ](https://www.pexels.com/photo/12834037/) | 1600 x 2400 / 210,979 B | `gallery/personal-reading.webp` | 1100 x 1650 / 66,976 B |
| [Martin de Arriba](https://www.pexels.com/photo/29858812/) | 1600 x 2400 / 304,871 B | `gallery/stage-curtain.webp` | 1100 x 1650 / 93,552 B |
| Existing generated still life | 960 x 960 / 214,332 B | `editorial-still-life.webp` (public root) | Reused as supplied |

The refined portraits also ship at 1280px on desktop and 480px and 780px on mobile. `node scripts/make-responsive-images.mjs --portraits-only` regenerates them from the source artwork. `node scripts/make-responsive-images.mjs --compare` writes all three test treatments to the ignored `test-results/portrait-variants/` directory. The previous public WebPs are retained for rollback and provide the byte budgets for the new derivatives.

The gallery uses the six supplied `1.jpg` through `6.jpg` photos in `public/images/gallery/`. The grid serves `1-440.webp` through `6-440.webp` and corresponding 720px square WebPs. The viewer loads `1.webp` through `6.webp`, which preserve the original framing and are capped at 1600px on the longest side.

Previous stock gallery thumbnails are listed for reference.

| Image | 440px derivative | 720px derivative |
| --- | --- | --- |
| nature-valley | `nature-valley-440.webp` / 440 x 223 / 5,908 B | `nature-valley-720.webp` / 720 x 365 / 12,606 B |
| coastal-village | `coastal-village-440.webp` / 440 x 293 / 25,964 B | `coastal-village-720.webp` / 720 x 480 / 68,024 B |
| culture-pottery | `culture-pottery-440.webp` / 440 x 293 / 44,214 B | `culture-pottery-720.webp` / 720 x 480 / 100,922 B |
| nature-wildflowers | `nature-wildflowers-440.webp` / 440 x 660 / 35,290 B | `nature-wildflowers-720.webp` / 720 x 1080 / 74,658 B |
| personal-reading | `personal-reading-440.webp` / 440 x 660 / 18,828 B | `personal-reading-720.webp` / 720 x 1080 / 33,942 B |
| stage-curtain | `stage-curtain-440.webp` / 440 x 660 / 20,704 B | `stage-curtain-720.webp` / 720 x 1080 / 42,688 B |

The Creativity cards use separate crops of the supplied photos. The WebPs are under `public/images/creativity/`.

| Source photo | Desktop WebP | Mobile WebP |
| --- | --- | --- |
| `Writing & Poetry.jpg` | `writing-poetry-desktop.webp` / 860 x 775 | `writing-poetry-mobile.webp` / 960 x 433 |
| `Theatre & Performance.jpg` | `theatre-performance-desktop.webp` / 402 x 362 | `theatre-performance-mobile.webp` / 480 x 217 |
| `Community & Culture.jpg` | `community-culture-desktop.webp` / 506 x 456 | `community-culture-mobile.webp` / 506 x 228 |
