// Must be the host the site is actually served on (Vercel 308-redirects the
// apex to www), or every canonical/sitemap URL we publish is a redirect.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.phuctholube.com";

export const SITE = {
  name: "Phúc Thọ",
  fullName: "Dầu Nhớt Phúc Thọ",
  // Legal entity behind the "Dầu Nhớt Phúc Thọ" brand, as registered.
  legalName: "CÔNG TY TNHH THƯƠNG MẠI PHÚC THỌ",
  taxCode: "3500378966",
  registeredAddress: "15 Mạc Đĩnh Chi, Phường Vũng Tàu, TP. Hồ Chí Minh",
  tagline: "Phân Phối Dầu Nhớt Công Nghiệp Chính Hãng Tại Vũng Tàu",
  foundedYear: 1996,
  phone: "0786060496",
  phoneDisplay: "078 606 0496",
  email: "info@phucthocoltd.com",
  address: "95 Xô Viết Nghệ Tĩnh, Phường Vũng Tàu, Thành Phố Hồ Chí Minh",
  zaloUrl: "https://zalo.me/0786060496",
  hours: [
    { days: "Thứ 2 - Thứ 6", time: "7:30 - 17:00" },
    { days: "Thứ 7", time: "7:30 - 16:30" },
    { days: "Chủ nhật", time: "Đóng cửa" },
  ],
} as const;

/**
 * Brand names as shown to visitors. "Dầu Nhớt" means "Lubricants"; English
 * pages use an unaccented, translated form readers can pronounce and search.
 * Chinese pages use 福寿 (the Sino-Vietnamese reading of Phúc Thọ), with the
 * Latin name kept alongside so visitors can match it to invoices and signs.
 */
export function siteNames(locale: string) {
  if (locale === "en") return { name: "Phuc Tho", fullName: "Phuc Tho Lubricants" };
  if (locale === "zh") return { name: "福寿", fullName: "福寿润滑油", latinName: "Phuc Tho" };
  return { name: SITE.name, fullName: SITE.fullName };
}

function stripAccents(s: string) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D");
}

/**
 * Vietnamese address -> conventional English form for English pages:
 * "95 Xô Viết Nghệ Tĩnh, Phường Vũng Tàu, Thành Phố Hồ Chí Minh" ->
 * "95 Xo Viet Nghe Tinh, Vung Tau Ward, Ho Chi Minh City". Chinese pages use
 * the same form: Vietnamese street names have no standard Chinese spelling,
 * and the Latin form is what appears on maps and delivery documents.
 */
export function localizedAddress(address: string, locale: string) {
  if (locale !== "en" && locale !== "zh") return address;
  return address
    .split(",")
    .map((part) => {
      const p = part.trim();
      if (/^(thành phố|tp\.?)\s*hồ chí minh$/i.test(p)) return "Ho Chi Minh City";
      const ward = p.match(/^phường\s+(.+)$/i);
      if (ward) return `${stripAccents(ward[1])} Ward`;
      const commune = p.match(/^xã\s+(.+)$/i);
      if (commune) return `${stripAccents(commune[1])} Commune`;
      return stripAccents(p);
    })
    .join(", ");
}

export type NavItem = {
  /** Key under "nav" in messages/*.json. */
  id: string;
  href: string;
  /** Only shown on the Vietnamese site (no translated content yet). */
  viOnly: boolean;
  /** Sub-items shown in a dropdown under this item in the header. */
  children?: NavItem[];
};

export const NAV_ITEMS: NavItem[] = [
  { id: "home", href: "/", viOnly: false },
  {
    id: "products",
    href: "/san-pham",
    viOnly: false,
    children: [
      { id: "equivalentFinder", href: "/tra-cuu-tuong-duong", viOnly: false },
      { id: "industries", href: "/linh-vuc-hoat-dong", viOnly: false },
    ],
  },
  { id: "about", href: "/ve-chung-toi", viOnly: false },
  { id: "services", href: "/dich-vu", viOnly: false },
  { id: "blog", href: "/tin-tuc", viOnly: true },
  { id: "contact", href: "/lien-he", viOnly: false },
];

export const HOME_STATS = [
  {
    value: "25+",
    label: "Gần 30 năm đồng hành cùng doanh nghiệp tại Hồ Chí Minh và các khu công nghiệp lân cận.",
  },
  {
    value: "1M",
    label: "Xấp xỉ 1 triệu lít dầu nhớt được cung cấp mỗi năm.",
  },
  {
    value: "100%",
    label: "100% sản phẩm đạt tiêu chuẩn chất lượng toàn cầu, được kiểm định nghiêm ngặt.",
  },
] as const;

export const HOME_SERVICES = [
  {
    title: "Tư vấn sản phẩm dầu nhớt",
    description:
      "Hỗ trợ chuyên sâu để lựa chọn sản phẩm dầu nhớt phù hợp nhất cho nhu cầu của bạn.",
    href: "/dich-vu",
  },
  {
    title: "Hỗ trợ kỹ thuật chuyên sâu",
    description:
      "Giải đáp thắc mắc và hỗ trợ kỹ thuật về ứng dụng dầu nhớt và các vấn đề liên quan.",
    href: "/dich-vu",
  },
  {
    title: "Dịch vụ đặt hàng số lượng lớn",
    description:
      "Cung cấp giải pháp mua dầu nhớt số lượng lớn với giá ưu đãi và logistics hiệu quả.",
    href: "/dich-vu",
  },
] as const;

export const BRANDS = [
  {
    slug: "shell",
    name: "Shell",
    description:
      "Thương hiệu dầu nhớt toàn cầu với các dòng Tellus, Rimula, Omala, Gadus — giải pháp bôi trơn toàn diện cho công nghiệp và vận tải.",
  },
  {
    slug: "mobil",
    name: "Mobil",
    description:
      "Công nghệ bôi trơn tiên tiến từ ExxonMobil: Mobil DTE, Delvac, SHC, Mobilgrease — hiệu suất vượt trội cho thiết bị công nghiệp nặng.",
  },
  {
    slug: "total",
    name: "Total",
    description:
      "Dầu nhớt TotalEnergies từ Pháp: Rubia, Azolla, Carter — chất lượng châu Âu với giá thành cạnh tranh cho mọi ngành công nghiệp.",
  },
  {
    slug: "castrol",
    name: "Castrol",
    description:
      "Thương hiệu dầu nhớt Anh Quốc hơn 120 năm: Hyspin, Alpha, Vecton, Magnatec — bảo vệ tối ưu cho động cơ và máy móc công nghiệp.",
  },
] as const;

export type BrandInfo = (typeof BRANDS)[number];

export function getBrandBySlug(slug: string): BrandInfo | undefined {
  return BRANDS.find((b) => b.slug === slug);
}
