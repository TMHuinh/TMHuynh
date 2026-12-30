# Personal Portfolio · Trương Minh Huynh

Portfolio VI/EN cho vị trí Full Stack Developer. Nội dung lấy từ CV và được đối chiếu với mã nguồn, tài liệu và demo của các dự án. Website chạy tĩnh với Angular 21, TypeScript 5.9, Angular Router và SCSS. Các lượt kiểm tra dùng ESLint, Angular TestBed với Vitest, Node Test Runner và Playwright.

## Chạy trên máy

Dùng Node.js 22.13+ trong nhánh 22 hoặc Node.js 24 và npm.

```powershell
npm.cmd ci
npm.cmd start
```

Mở `http://localhost:4200`. Trang gốc ưu tiên ngôn ngữ dùng lần gần nhất và mặc định tiếng Việt ở lượt đầu. Có thể vào thẳng `/vi` hoặc `/en`. Theme mặc định là sáng. Hai tùy chọn được lưu trong trình duyệt khi storage khả dụng.

### Angular CLI

`npm.cmd start` chạy Angular CLI cục bộ. Có thể gọi alias bằng `npm.cmd run ng -- s`.

Để dùng lệnh trần `ng s` trong PowerShell, cài CLI global đúng bản CLI của dự án sau khi đã chọn phiên bản Node.js cần dùng.

```powershell
npm.cmd install --global @angular/cli@21.2.23
Get-Command ng.cmd
ng s
```

Nếu PowerShell chặn `ng.ps1`, dùng `ng.cmd s`. Nếu `Get-Command ng.cmd` chưa thấy CLI, kiểm tra thư mục trả về bởi `npm.cmd config get prefix` có trong PATH người dùng rồi mở PowerShell mới.

```powershell
npm.cmd run ng -- g c pages/example --dry-run
```

CLI tạo `src/app/pages/example/example.ts`, `example.html`, `example.scss` và `example.spec.ts`. Bỏ `--dry-run` khi cần tạo component thật.

## Trang và URL

| Trang | Tiếng Việt | English |
| --- | --- | --- |
| Trang chủ | `/vi` | `/en` |
| Giới thiệu | `/vi/gioi-thieu` | `/en/about` |
| Kinh nghiệm | `/vi/kinh-nghiem` | `/en/experience` |
| Dự án | `/vi/du-an` | `/en/projects` |
| Chi tiết dự án | `/vi/du-an/:slug` | `/en/projects/:slug` |
| Kỹ năng | `/vi/ky-nang` | `/en/skills` |
| Liên hệ | `/vi/lien-he` | `/en/contact` |
| 404 | `/vi/404` | `/en/404` |

Slug hiện có gồm `seafood-provenance-system` và `electronics-shop-management`. Một component chi tiết dùng chung đọc dữ liệu theo slug. Bộ chuyển ngôn ngữ giữ trang hoặc dự án, query và fragment. Route thiếu và slug sai hiển thị 404 theo ngôn ngữ.

## Cấu trúc

| Đường dẫn | Nội dung |
| --- | --- |
| `src/app/app` | Layout gốc và RouterOutlet |
| `src/app/pages` | Các trang lazy-load, mỗi trang có thư mục riêng |
| `src/app/components` | Header, Footer, PageHeading, ProjectCard, Timeline, Tags, SocialLinks và ContactCta |
| `src/app/services` | Route, locale, bản dịch và SEO |
| `src/app/core` | Hồ sơ, danh mục dự án và hàm dùng chung cho URL và ngày tháng |
| `src/scss` và `src/styles.scss` | Variables, reset, mixins và style dùng chung. Style riêng nằm cạnh component |
| `public/assets/i18n` | Từ điển `vi.json` và `en.json` |
| `public` | CV PDF, favicon, ảnh WebP, ảnh chia sẻ và cấu hình 404 cho host tĩnh |
| `scripts` | Build, unit tests và Playwright E2E |

Font Inter Việt/Latin và logo công nghệ Devicon được lưu cục bộ cùng giấy phép tại `public/assets`. Liên hệ dùng `mailto:`, Clipboard API và các liên kết hồ sơ. Bản CV tải về giữ bố cục gốc và đã bỏ số điện thoại cùng liên kết gọi. Ảnh giới thiệu dự án dùng màn hình tra cứu thủy sản và ảnh chụp trang demo HuinhStore.

### Khảo sát dự án tham khảo

| Hạng mục | Digital And Stock | LaLo Profile |
| --- | --- | --- |
| Stack | Angular 21.2, Angular SSR, ngx-translate 18, AOS, Swiper, Boxicons | Angular 21.2, Angular SSR, ngx-translate 15, Tailwind 3, PostCSS |
| Tổ chức | `pages/`, `components/`, `services/`; tên file ngắn; template và SCSS theo component | Thư mục phẳng theo feature; class hậu tố `Component`; template và CSS theo component |
| Route và i18n | Route tiếng Anh dạng phẳng, import trực tiếp; JSON VI/EN tại `public/assets/i18n` | Route phẳng theo giải pháp, import trực tiếp; JSON VI/EN tại `public/i18n` |
| Style và assets | Reset, variables, mixins SCSS, breakpoint 768 px và assets cục bộ | Utility Tailwind, global CSS và CSS component, hình trong `public/image` |
| Layout và build | Header/Footer quanh RouterOutlet; Angular application builder, prerender và SSR entry | Header/Footer quanh RouterOutlet; Angular application builder và prerender |
| Giao diện đang chạy | Header đen/vàng, hero nền sáng, điều hướng thu gọn trên mobile | Header xanh, điểm nhấn cam, hero hai cột trên desktop và menu thu gọn trên mobile |

Portfolio kế thừa Angular standalone, layout điều hướng chung, style theo feature, tài nguyên local, từ điển VI/EN và prerender. Hai file JSON nhóm khóa theo `HEADER`, `FOOTER`, `HOME`, từng trang và `PROJECTS` theo slug. Angular import JSON lúc build để prerender nội dung theo locale ngay trong HTML. SCSS đảm nhiệm theme và responsive. Angular Router lazy-load từng trang.

### Cập nhật nội dung

- Hồ sơ, liên kết, thời gian làm việc và nhóm kỹ năng nằm trong `src/app/core/profile.ts`.
- Cập nhật cùng khóa trong `public/assets/i18n/vi.json` và `public/assets/i18n/en.json` cho lời giới thiệu, kinh nghiệm, nhãn và metadata.
- Thêm dự án vào `src/app/core/projects.ts` với slug duy nhất, loại dự án, ngày tháng dạng `YYYY-MM`, stack và liên kết. Thêm cùng slug dưới `PROJECTS` ở cả hai file dịch. Đưa ảnh vào `public/assets` và thêm alt tương ứng. Danh sách, route chi tiết, prerender và sitemap tự dùng dữ liệu mới.
- Khi thay CV, giữ đường dẫn trong `profile.ts` khớp với tên file và rà lại thông tin cá nhân được phép công khai.

## Build và triển khai

Build để xem thử bằng `npm run build`. Bản xem thử có `noindex` và robots chặn crawl. Khi đã có domain, đặt `SITE_URL` là HTTPS origin thực tế rồi build. Thay giá trị minh họa trong lệnh sau bằng domain dùng để phát hành.

```powershell
$env:SITE_URL = 'https://portfolio.example.com'
npm run build
```

Angular prerender HTML cho 16 URL nội dung và hai trang 404. HTML có title, description, canonical, hreflang, Open Graph, Twitter metadata và JSON-LD khi `SITE_URL` đã được cấu hình. Build sinh `sitemap.xml` và `robots.txt` từ cùng origin.

Xuất bản thư mục `dist/personal-portfolio/browser`. Với Netlify, dùng lệnh build `npm run build`, thư mục publish như trên và đặt biến môi trường `SITE_URL`. File `_redirects` ánh xạ các đường dẫn thiếu sang trang 404 phù hợp. Host tĩnh khác cần phục vụ `index.html` trong từng thư mục, ưu tiên file tồn tại rồi mới dùng `404.html` hoặc trang 404 theo ngôn ngữ. Giữ mã HTTP 404 cho URL thiếu.

## Kiểm tra

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
npm.cmd run build
npx.cmd playwright install chromium
npm.cmd run test:e2e
```

`npm.cmd test` chạy component specs qua Angular CLI, sau đó chạy kiểm tra dữ liệu. `npm.cmd run watch` theo dõi bản build Angular ở chế độ dev. Dùng `npm.cmd run build` để tạo đầu ra phát hành và metadata.

Có thể đặt `CHROMIUM_PATH` nếu dùng trình duyệt Chromium đã cài. Giữ cùng giá trị `SITE_URL` trong lúc build và test E2E để kiểm tra canonical, sitemap và robots của bản public.


## Mốc nghiệm thu trước refactor

- ESLint và TypeScript type check đạt. Unit tests 3/3. Playwright Chromium 3/3, gồm truy cập trực tiếp, refresh, đổi ngôn ngữ, theme, clipboard, tải CV, menu bàn phím và HTTP 404. Kiểm tra bố cục ở 320, 375, 768, 1024 và 1440 px.
- Production build tạo 18 route prerender. Bundle ban đầu 316,39 kB, ước tính truyền 87,97 kB. Một lượt kiểm thử dùng origin minh họa để kiểm tra canonical, hreflang, JSON-LD, sitemap và robots từ HTML phản hồi thực tế.
- Lighthouse cục bộ trên trang chủ VI ở cấu hình mobile đạt Performance 78, Accessibility 100, Best Practices 100 và SEO 100. Trang chi tiết Seafood EN ở cấu hình desktop đạt 100 cả bốn mục.
- GitHub và hai demo dự án trả HTTP 200. LinkedIn giữ URL từ CV và trả HTTP 999 với yêu cầu tự động, nên chưa xác minh hồ sơ trực tiếp.
- READY để triển khai tĩnh. Khi phát hành, đặt SITE_URL bằng HTTPS origin thực tế rồi build lại.

## Kết quả refactor

- Giữ Angular Core 21.2.22 và CLI/Build/SSR 21.2.23. CLI dry-run sinh đủ bốn file. Cả 17 page và component hiện có đều dùng cấu trúc này.
- ESLint, typecheck, 17 component specs, 3 kiểm tra dữ liệu và 3 bài Playwright đều đạt. Kiểm tra SEO với `SITE_URL` thử nghiệm đạt và alias `ng s` chạy được qua CLI cục bộ.
- So sánh 18 URL khi tắt JavaScript cho cùng tiêu đề, nội dung, liên kết, alt ảnh và metadata ở bản xem thử. CV, ảnh và favicon giữ nguyên checksum.
- So sánh 22 cặp ảnh toàn trang ở desktop, tablet và mobile, gồm theme sáng và tối. Có 20 cặp giống từng pixel. Hai cặp còn lại lệch bốn pixel viền ở mức 1 RGB mỗi cặp.
- Bundle ban đầu của bản xem thử giảm từ 316,36 kB xuống 308,98 kB. CSS toàn cục giảm từ 13,42 kB xuống 3,92 kB.
