/**
 * Email Image URL Configuration
 * 
 * This utility manages image URLs for emails, switching between:
 * - Testing: ImgBB or Vercel preview deployments
 * - Production: savart.com domain
 */

// Image mapping - maps image filename to ImgBB URL (for testing) or domain path (for production)
const IMAGE_MAP = {
  logo: {
    filename: "logo.png",
    imgbUrl: "https://i.ibb.co/LDWGDzvx/logo.png",
    path: "/gen4-emails/logo.png", // Will be converted to PNG
  },
  text: {
    filename: "text.png",
    imgbUrl: "https://i.ibb.co/LXGZhMFk/text.png",
    path: "/gen4-emails/Savart Gen4.svg", // Using SVG, but PNG exists
  },
  maskGroup: {
    filename: "Mask-group.png",
    imgbUrl: "https://i.ibb.co/Pz6Knd2Q/Mask-group.png",
    path: "/gen4-emails/Mask group.png",
  },
  mail: {
    filename: "mail.png",
    imgbUrl: "https://i.ibb.co/TqpCXb1Q/mail.png",
    path: "/gen4-emails/mail.png",
  },
  appStoreBadge: {
    filename: "App-Store-Badge-1.png",
    imgbUrl: "https://i.ibb.co/nN6tsT9T/App-Store-Badge-1.png",
    path: "/gen4-emails/AppStore Badge 1.png",
  },
  googlePlayBadge: {
    filename: "Google-Play-Badge-1.png",
    imgbUrl: "https://i.ibb.co/F4dCn1QM/Google-Play-Badge-1.png",
    path: "/gen4-emails/Google Play Badge 1.png",
  },
  userIcon: {
    filename: "User.png",
    imgbUrl: "https://i.ibb.co/GvryVCpR/User.png",
    path: "/gen4-emails/User.png",
  },
  fileIcon: {
    filename: "File.png",
    imgbUrl: "https://i.ibb.co/fYpsggVV/File.png",
    path: "/gen4-emails/File.png",
  },
  coinIcon: {
    filename: "Coin.png",
    imgbUrl: "https://i.ibb.co/xK6yDL96/Coin.png",
    path: "/gen4-emails/Coin.png",
  },
  helpIcon: {
    filename: "Help.png",
    imgbUrl: "https://i.ibb.co/tMK6VJ4M/Help.png",
    path: "/gen4-emails/Help.png",
  },
  banner1DayToGo: {
    filename: "1-Day-s-to-go.jpg",
    imgbUrl: "https://i.ibb.co/xKHdHP8n/1-Day-s-to-go.jpg",
    path: "/gen4-emails/banners/1-Day-s-to-go.jpg",
  },
  banner2DaysToGo: {
    filename: "2-Days-to-go.jpg",
    imgbUrl: "https://i.ibb.co/xtQNP9Z2/2-Days-to-go.jpg",
    path: "/gen4-emails/banners/2-Days-to-go.jpg",
  },
  banner3DaysToGo: {
    filename: "3-Days-to-go.jpg",
    imgbUrl: "https://i.ibb.co/7NZZvMgv/3-Days-to-go.jpg",
    path: "/gen4-emails/banners/3-Days-to-go.jpg",
  },
  banner4DaysToGo: {
    filename: "4-Days-to-go.jpg",
    imgbUrl: "https://i.ibb.co/PZg21y6w/4-Days-to-go.jpg",
    path: "/gen4-emails/banners/4-Days-to-go.jpg",
  },
  banner5DaysToGo: {
    filename: "5-Days-to-go.jpg",
    imgbUrl: "https://i.ibb.co/NdNcTB42/5-Days-to-go.jpg",
    path: "/gen4-emails/banners/5-Days-to-go.jpg",
  },
  banner6DaysToGo: {
    filename: "6-Days-to-go.jpg",
    imgbUrl: "https://i.ibb.co/nq4QpP5g/6-Days-to-go.jpg",
    path: "/gen4-emails/banners/6-Days-to-go.jpg",
  },
  banner7DaysToGo: {
    filename: "7-Days-to-go.jpg",
    imgbUrl: "https://i.ibb.co/HDKPS3tQ/7-Days-to-go.jpg",
    path: "/gen4-emails/banners/7-Days-to-go.jpg",
  },
  banner8DaysToGo: {
    filename: "8-Days-to-go.jpg",
    imgbUrl: "https://i.ibb.co/Xf7W8MbS/8-Days-to-go.jpg",
    path: "/gen4-emails/banners/8-Days-to-go.jpg",
  },
} as const;

/**
 * Get base URL for images
 * Priority:
 * 1. NEXT_PUBLIC_IMAGE_BASE_URL (custom domain)
 * 2. VERCEL_URL (if deployed on Vercel)
 * 3. NEXT_PUBLIC_BASE_URL (fallback)
 * 4. null (use ImgBB for testing)
 */
function getImageBaseUrl(): string | null {
  // For production: use savart.com
  if (process.env.NEXT_PUBLIC_IMAGE_BASE_URL) {
    return process.env.NEXT_PUBLIC_IMAGE_BASE_URL.replace(/\/$/, "");
  }

  // For Vercel deployments: use Vercel URL
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  // For localhost testing: return null (will use ImgBB)
  return null;
}

/**
 * Get image URL based on environment
 * - Production: Uses savart.com domain
 * - Vercel Deploy: Uses Vercel preview URL
 * - Localhost: Uses ImgBB URLs for testing
 */
export function getImageUrl(imageKey: keyof typeof IMAGE_MAP): string {
  const baseUrl = getImageBaseUrl();
  const imageConfig = IMAGE_MAP[imageKey];

  // If we have a base URL (production/Vercel), use domain images
  if (baseUrl) {
    // Handle spaces in filenames
    const encodedPath = imageConfig.path.replace(/ /g, "%20");
    return `${baseUrl}${encodedPath}`;
  }

  // For localhost testing, use ImgBB
  return imageConfig.imgbUrl;
}

/**
 * Get all image URLs as an object (useful for email templates)
 */
export function getAllImageUrls() {
  return {
    logo: getImageUrl("logo"),
    text: getImageUrl("text"),
    maskGroup: getImageUrl("maskGroup"),
    mail: getImageUrl("mail"),
    appStoreBadge: getImageUrl("appStoreBadge"),
    googlePlayBadge: getImageUrl("googlePlayBadge"),
    userIcon: getImageUrl("userIcon"),
    fileIcon: getImageUrl("fileIcon"),
    coinIcon: getImageUrl("coinIcon"),
    helpIcon: getImageUrl("helpIcon"),
    banner1DayToGo: getImageUrl("banner1DayToGo"),
    banner2DaysToGo: getImageUrl("banner2DaysToGo"),
    banner3DaysToGo: getImageUrl("banner3DaysToGo"),
    banner4DaysToGo: getImageUrl("banner4DaysToGo"),
    banner5DaysToGo: getImageUrl("banner5DaysToGo"),
    banner6DaysToGo: getImageUrl("banner6DaysToGo"),
    banner7DaysToGo: getImageUrl("banner7DaysToGo"),
    banner8DaysToGo: getImageUrl("banner8DaysToGo"),
  };
}

