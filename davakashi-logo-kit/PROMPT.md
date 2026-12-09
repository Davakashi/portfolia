# Лого нэвтрүүлэх — Thorn Star (Өргөс)

## Хэрхэн ашиглах

1. Zip-ийг задлаад `brand-kit/` фолдерыг portfolio repo-гийнхоо root руу хуулна.
2. Claude Code-оо repo дотроо нээгээд доорх **Prompt** хэсгийг бүтнээр нь хуулж өгнө.
3. `extras/avatar-1024.png` нь GitHub, LinkedIn-ийн профайл зурагт зориулагдсан. Repo руу хийх шаардлагагүй.

## brand-kit доторх файлууд

| Файл                                                        | Юунд хэрэглэх                                                                                                     |
| ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `components/brand/ThornStar.tsx`                            | React component. `currentColor` ашигладаг, `variant` нь `full` эсвэл `small`, intro animation болон nav hover-той |
| `components/brand/thorn-star-paths.ts`                      | Логоны path өгөгдөл (генерацлагдсан, гараар засахгүй)                                                             |
| `styles/thorn-star.css`                                     | Intro animation, nav hover эргэлт, reduced-motion                                                                 |
| `public/brand/logo-white.svg`, `logo-black.svg`             | Бүрэн дэлгэрэнгүй лого, 40px ба түүнээс том хэмжээнд                                                              |
| `public/brand/logo-small-white.svg`, `logo-small-black.svg` | Хялбаршуулсан лого (зузаан туяа, нарийн зураасгүй), 40px-ээс бага хэмжээнд                                        |
| `app/icon.svg`                                              | Favicon. Browser dark горимд байвал цагаан, light горимд хар болно                                                |
| `app/favicon.ico`                                           | 16/32/48px, хар дэвсгэр дээр цагаан лого                                                                          |
| `app/apple-icon.png`                                        | 180×180, iOS-ийн home screen-д                                                                                    |

---

## Prompt

```
Portfolio-гийн одоогийн "D" логог шинэ лого Thorn Star (Өргөс)-оор солих хэрэгтэй. Шаардлагатай бүх файл repo-гийн root дахь `brand-kit/` фолдерт бэлэн байгаа. Эхлээд project-ийн бүтцийг шалга: `app/` эсвэл `src/app/` аль нь вэ, component-ууд хаана байдаг, global CSS аль файл вэ, path alias (`@/...`) байгаа эсэх, package manager аль нь вэ. Тэгээд доорх ажлыг тэр бүтцэд тааруулж хий.

ДҮРЭМ
- Лого зөвхөн хар цагаан байна. Бүх path `fill="currentColor"` ашигладаг тул өнгийг CSS `color: var(--text)`-ээр өгнө. Ингэснээр dark theme-д цагаан, light theme-д хар болно. Логонд cyan/violet gradient болон өнгөт glow хэрэглэхгүй. Сайтын бусад accent өнгөнд (cyan, violet гэх мэт) хүрэхгүй.
- `thorn-star-paths.ts` доторх path-уудыг өөрчлөх, дахин зурах, "цэвэрлэх" хэрэггүй. Энэ нь генерацлагдсан файл.
- 40px-ээс бага газар `variant="small"`, 40px ба түүнээс том газар `variant="full"` ашиглана.

1. ФАЙЛ БАЙРЛУУЛАХ
- `brand-kit/components/brand/ThornStar.tsx` болон `thorn-star-paths.ts` файлуудыг project-ийн components фолдер доторх `brand/` руу хуул (жишээ нь `components/brand/`). Import-ийг project-ийн alias-д тааруул.
- `brand-kit/styles/thorn-star.css`-ийн агуулгыг global CSS-ийн төгсгөлд нэм, эсвэл root layout дотор нэг удаа import хий.
- `brand-kit/public/brand/*` файлуудыг `public/brand/` руу хуул.
- `brand-kit/app/icon.svg`, `favicon.ico`, `apple-icon.png` файлуудыг App Router-ийн `app/` фолдерын root руу хуул. Хуучин `favicon.ico` байвал түүнийг соль.

2. NAV
Nav-ийн зүүн талд байгаа gradient "D" glyph-ийг ол. Түүний path нь `M18 10 H40 A30 30 0 0 1 40 70 H18 Z`, gradient-ийн id нь ихэвчлэн `dg2`. Үүнийг дараахаар соль:
  <ThornStar variant="small" size={24} className="thorn-star--spin" />
Link-ийн өнгө `color: var(--text)` эсэхийг шалга. `davakashi.dev` бичвэр болон link-ийн `aria-label` хэвээр үлдэнэ. Лого декоратив тул `title` өгөхгүй. Hover хийхэд 120° эргэх нь CSS-д аль хэдийн бий. Mobile menu, footer гэх мэт өөр газар D glyph байвал тэдгээрийг ч мөн адил соль.

3. INTRO
Intro дэлгэц дээрх "D" glyph-ийг ол. Энэ нь stroke-оор зурагдаад дараа нь fill болдог, keyframes нь `drawD`/`fillD`, gradient-ийн id нь `dg`. Үүнийг дараахаар соль:
  <ThornStar variant="full" size={76} animated />
- Хэрэггүй болсон `drawD`, `fillD` keyframes болон `dg` gradient-ийг устга.
- Хуучин cyan glow `drop-shadow(0 0 18px var(--glow))`-ийн оронд dark theme-д саарал glow `drop-shadow(0 0 18px rgba(229,231,235,.25))` хэрэглэ. Light theme-д glow хэрэггүй.
- `<` `/>` хаалтууд, loader bar, intro-гийн нийт хугацаа (1.1s дээр fade out) өөрчлөгдөхгүй. Шинэ animation ойролцоогоор 1 секундэд дуусна.
- `prefers-reduced-motion` үед animation унтардаг нь CSS-д бий. Intro-г бүхэлд нь алгасдаг логик байгаа бол хэвээр үлдээ.

4. FAVICON
Next.js-ийн file convention-оор `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png` автоматаар холбогдоно. `layout.tsx` дахь `metadata.icons` эсвэл `<head>` дотор хуучин favicon руу гараар заасан link байвал устга.

5. OG IMAGE (байхгүй бол үүсгэ)
`app/opengraph-image.tsx`-ийг `next/og`-ийн `ImageResponse` ашиглан үүсгэ. Хэмжээ 1200×630, хар дэвсгэр `#000`. Голд нь цагаан лого (`THORN_STAR_FULL` path-уудаар inline SVG, ойролцоогоор 280px) байрлуул. Доор нь "Davaajargal Tumurtogoo"-г цагаанаар, "Full-Stack Developer"-ийг `#9CA3AF` өнгөөр бич. Space Grotesk фонт ачаалах боломжтой бол түүнийг ашигла. `alt` нь "Davaajargal Tumurtogoo — Full-Stack Developer".

6. ШАЛГАХ
- Project-ийн package manager-аар lint болон build ажиллуулж, алдаагүй эсэхийг шалга.
- Dev server дээр шалга: nav-ийн лого dark theme-д цагаан, light theme-д хар харагдаж байгаа эсэх, hover хийхэд эргэж байгаа эсэх.
- Intro animation гарч байгаа эсэх, reduced motion асаахад лого шууд бүтнээрээ харагдаж байгаа эсэх.
- Browser tab дээр шинэ favicon гарч байгаа эсэх (hard refresh хий).
- Эцэст нь `brand-kit/` фолдерыг устга, хийсэн өөрчлөлтөө товч жагсааж тайлагна.
```
