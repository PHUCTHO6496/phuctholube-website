import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/db";
import { SITE } from "@/lib/constants";
import { DATA_REVALIDATE_SECONDS } from "@/lib/cache-config";

const SETTINGS_SELECT = {
  logoUrl: true,
  heroImageUrl: true,
  galleryImages: true,
  statYearsValue: true,
  statYearsLabel: true,
  statYearsLabelEn: true,
  statYearsLabelZh: true,
  statVolumeValue: true,
  statVolumeLabel: true,
  statVolumeLabelEn: true,
  statVolumeLabelZh: true,
  statQualityValue: true,
  statQualityLabel: true,
  statQualityLabelEn: true,
  statQualityLabelZh: true,
  address: true,
  phone: true,
  email: true,
  zaloUrl: true,
  facebookUrl: true,
  linkedinUrl: true,
  hoursMonFri: true,
  hoursSat: true,
  hoursSun: true,
  leadGuidePdfUrl: true,
} as const;

async function fetchSiteSettings() {
  const settings = await prisma.siteSettings.findUnique({
    where: { id: 1 },
    select: SETTINGS_SELECT,
  });

  if (!settings) {
    return {
      logoUrl: null,
      heroImageUrl: null,
      galleryImages: [] as string[],
      statYearsValue: "25+",
      statYearsLabel: SITE.name,
      statYearsLabelEn: null,
      statYearsLabelZh: null,
      statVolumeValue: "1M",
      statVolumeLabel: "",
      statVolumeLabelEn: null,
      statVolumeLabelZh: null,
      statQualityValue: "100%",
      statQualityLabel: "",
      statQualityLabelEn: null,
      statQualityLabelZh: null,
      address: SITE.address,
      phone: SITE.phone,
      email: SITE.email,
      zaloUrl: SITE.zaloUrl,
      facebookUrl: null,
      linkedinUrl: null,
      hoursMonFri: SITE.hours[0].time,
      hoursSat: SITE.hours[1].time,
      hoursSun: SITE.hours[2].time,
      leadGuidePdfUrl: null,
    };
  }

  return settings;
}

export const getSiteSettings = unstable_cache(fetchSiteSettings, ["site-settings"], {
  tags: ["settings"],
  revalidate: DATA_REVALIDATE_SECONDS,
});

export type SiteSettingsData = Awaited<ReturnType<typeof getSiteSettings>>;
