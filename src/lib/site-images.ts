// Real photos of Phúc Thọ — warehouse, deliveries, team, customer sites —
// copied from the home-page gallery into public/images/cong-ty with EXIF
// (incl. GPS) stripped, so pages don't depend on the admin gallery order.
// Alt text lives in messages under "photos.<key>".
export const PHOTOS = {
  warehouse: "/images/cong-ty/kho-phuy-dau.jpg",
  bucketStore: "/images/cong-ty/kho-xo-dau.jpg",
  truckLoading: "/images/cong-ty/xep-phuy-len-xe-tai.jpg",
  technician: "/images/cong-ty/ky-thuat-tai-kho-khach-hang.jpg",
  constructionSite: "/images/cong-ty/phuy-dau-tai-cong-trinh.jpg",
  team: "/images/cong-ty/doi-ngu-phuc-tho.jpg",
  deliveryVan: "/images/cong-ty/xe-giao-hang.jpg",
  portSite: "/images/cong-ty/phuy-dau-tai-cang.jpg",
} as const;

export type PhotoKey = keyof typeof PHOTOS;

// Default pictures for product categories and industries, used until the
// owner uploads one in admin (the uploaded `image` field always wins).
// Stock photos from Unsplash (Unsplash License, free tier — no attribution
// required), downloaded 2026-11-30; the comment after each path is the
// source id: https://images.unsplash.com/photo-<id>.
const CATEGORY_IMAGES: Record<string, string> = {
  "dau-thuy-luc": "/images/danh-muc/dau-thuy-luc.jpg", // 1580901369227-308f6f40bdeb
  "dau-dong-co-diesel": "/images/danh-muc/dau-dong-co-diesel.jpg", // 1637296001293-43ec1ac4e5ed
  "dau-dong-co-xang": "/images/danh-muc/dau-dong-co-xang.jpg", // 1725289339928-06ee31684df5
  "dau-dong-co-gas": "/images/danh-muc/dau-dong-co-gas.jpg", // 1707498633827-936bb448b513
  "dau-banh-rang": "/images/danh-muc/dau-banh-rang.jpg", // 1524514587686-e2909d726e9b
  "dau-may-nen-khi": "/images/danh-muc/dau-may-nen-khi.jpg", // 1737874132953-b39a4812875d
  "dau-tuan-hoan": "/images/danh-muc/dau-tuan-hoan.jpg", // 1513828742140-ccaa28f3eda0
  "nuoc-lam-mat": "/images/danh-muc/nuoc-lam-mat.jpg", // 1677230017863-cae4537fd688
  "mo-boi-tron": "/images/danh-muc/mo-boi-tron.jpg", // 1643933871541-090062935680
  "dau-truyen-nhiet": "/images/danh-muc/dau-truyen-nhiet.jpg", // 1618840626133-54463084a141
  "dau-cat-got": "/images/danh-muc/dau-cat-got.jpg", // 1740209475472-aa7d280f7452
  "dau-tuabin": "/images/danh-muc/dau-tuabin.jpg", // 1720670996646-2f5d69a10ee7
  "dau-lanh": "/images/danh-muc/dau-lanh.jpg", // 1774290331891-5d759056c68d
  "dau-trang": "/images/danh-muc/dau-trang.jpg", // 1617155093730-a8bf47be792d
  "dau-cach-dien": "/images/danh-muc/dau-cach-dien.jpg", // 1509390144018-eeaf65052242
  "dau-ranh-truot": "/images/danh-muc/dau-ranh-truot.jpg", // 1666618090858-fbcee636bd3e
  "dau-cong-nghiep-wg": "/images/danh-muc/dau-cong-nghiep-wg.jpg", // 1697281679213-fcab27e10ad4
};

const INDUSTRY_IMAGES: Record<string, string> = {
  "dau-khi": "/images/linh-vuc/dau-khi.jpg", // 1749073668528-38ab64575f5d
  "hang-hai": "/images/linh-vuc/hang-hai.jpg", // 1759272548457-12b8580bfca7
  "san-xuat": "/images/linh-vuc/san-xuat.jpg", // 1764185800646-f75f7e16e465
  "van-tai": "/images/linh-vuc/van-tai.jpg", // 1611746351408-c0a1346be8e8
  // Our own photo: drums delivered to a customer's construction site.
  "xay-dung": PHOTOS.constructionSite,
};

export function categoryImage(slug: string, uploaded?: string | null): string | null {
  return uploaded || CATEGORY_IMAGES[slug] || null;
}

export function industryImage(slug: string, uploaded?: string | null): string | null {
  return uploaded || INDUSTRY_IMAGES[slug] || null;
}
