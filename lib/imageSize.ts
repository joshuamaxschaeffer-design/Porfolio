/**
 * Real pixel sizes of images and clips that sit in the page flow with an automatic height
 * (or width). Spreading `imgSize(src)` onto an <img> lets the browser hold
 * the right amount of space before the file arrives, so the page doesn't jump
 * while someone scrolls. A file that isn't listed simply gets no size.
 */
const SIZES: Record<string, Record<string, [number, number]>> = {
  '/baserate/arch': {
    'crystalization.webp': [1302, 932],
    'data-hierarchy.webp': [874, 932],
    'feature-ecosystem.webp': [874, 932],
    'workflow.webp': [874, 932],
  },
  '/baserate/branding': {
    'colored-bar.webp': [1047, 249],
  },
  '/baserate/scalability': {
    'scalability-1.webp': [1100, 1100],
    'scalability-2.webp': [1100, 1100],
    'scalability-3.webp': [1100, 1100],
    'scalability-4.webp': [1100, 1100],
    'scalability-5.webp': [1100, 1100],
    'scalability-6.webp': [1100, 1100],
  },
  '/home/wingstop': {
    'wingd-logo.webp': [1100, 381],
  },
  '/panda': {
    'firecracker-shrimp.webp': [1272, 980],
  },
  '/panda/marketing/food': {
    'chopsticks.webp': [800, 1104],
    'cookie.webp': [700, 823],
    'firecracker-chicken.webp': [1000, 1020],
    'shrimp.webp': [1000, 1020],
  },
  '/panda/marketing/live': {
    'home.webp': [800, 3855],
    'innovation.webp': [800, 2280],
    'our-family.webp': [800, 2192],
    'our-food.webp': [800, 1568],
    'our-shop.webp': [800, 1175],
    'our-values.webp': [800, 2178],
    'philosophy.webp': [800, 3156],
  },
  '/panda/marketing/ux': {
    'family.webp': [1100, 2238],
    'food.webp': [1100, 2161],
    'home.webp': [672, 2600],
    'innovation.webp': [890, 2600],
    'philosophy.webp': [943, 2600],
    'shop.webp': [1100, 1710],
    'sitemap.webp': [1600, 978],
  },
  '/panda/mvp': {
    'chopsticks.webp': [760, 1049],
    'cookie.webp': [700, 823],
    'firecracker-chicken.webp': [900, 918],
    'screen1.webp': [750, 1622],
    'screen2.webp': [750, 1624],
    'screen3.webp': [750, 1624],
    'screen4.webp': [750, 1624],
    'shrimp.webp': [900, 918],
  },
  '/panda/pivot': {
    'homepage-hero.webp': [1200, 704],
    'phone1-back-shadow.webp': [1100, 1361],
    'phone1-shadow.webp': [1100, 992],
    'phone1.webp': [1100, 1241],
    'phone2-back-shadow.webp': [1100, 1425],
    'phone2.webp': [1100, 1241],
  },
  '/panda/rewards': {
    'desktop-redemption.webp': [1440, 1289],
  },
  '/samsung/work': {
    'landing-1.webp': [1100, 2954],
    'landing-2.webp': [1100, 2731],
    'landing-3.webp': [1100, 2897],
    'store-locator-full.webp': [1200, 1880],
    'store-locator-module.webp': [1400, 722],
    'table-1.webp': [1600, 900],
    'table-2.webp': [1600, 900],
    'table-3.webp': [1600, 900],
    'table-device-cropped.webp': [1894, 1530],
  },
  '/wingstop/appstore': {
    'group-12.webp': [1400, 727],
    'x-1.webp': [820, 1775],
    'x-2.webp': [820, 1775],
    'x-3.webp': [820, 1775],
    'x-4.webp': [820, 1775],
    'x-5.webp': [820, 1775],
  },
  '/wingstop/careers': {
    'careers.webp': [900, 5582],
    'corporate.webp': [900, 5237],
    'restaurant.webp': [900, 6117],
  },
  '/wingstop/crm': {
    'crm-25days.webp': [700, 3551],
    'crm-5off.webp': [700, 4942],
    'crm-60wings.webp': [700, 3115],
    'crm-biggame.webp': [700, 5488],
    'crm-bignight.webp': [700, 3302],
    'crm-freedelivery.webp': [700, 4965],
    'crm-welcome.webp': [700, 6263],
  },
  '/wingstop/crmgif': {
    'explosion.mp4': [1200, 1000],
    'face-emoji.mp4': [1200, 214],
    'flavor-combos.mp4': [1200, 400],
    'zoom.mp4': [1200, 200],
  },
  '/wingstop/darkmode': {
    'dm-1.webp': [750, 3494],
    'dm-2.webp': [750, 2372],
    'dm-3.webp': [750, 3772],
    'dm-4.webp': [750, 1624],
    'dm-checkout.webp': [750, 2960],
  },
  '/wingstop/desktopapp': {
    'd-drink.webp': [1500, 1096],
    'd-flavor-custom.webp': [1500, 1096],
    'd-flavors.webp': [1500, 3238],
    'd-product.webp': [1440, 2400],
    'd-side.webp': [1500, 1096],
  },
  '/wingstop/devices': {
    'phone.webp': [700, 708],
    'screens.webp': [1400, 2388],
  },
  '/wingstop/flavor': {
    'd-garlic-parm.webp': [1100, 2353],
    'd-lemon-pepper.webp': [1100, 2360],
    'd-louisiana-rub.webp': [1100, 2353],
    'm-all-flavors.webp': [750, 7766],
    'm-lemon-pepper.webp': [750, 5116],
  },
  '/wingstop/food': {
    'float-fry-group.webp': [700, 439],
    'float-fry.webp': [444, 227],
    'float-wing.webp': [600, 578],
    'top-fries.webp': [600, 519],
    'top-sauce.webp': [358, 452],
    'top-wings.webp': [700, 591],
  },
  '/wingstop/hero2': {
    'device-home.webp': [900, 1535],
  },
  '/wingstop/location': {
    'loc-1.webp': [750, 10134],
    'loc-2.webp': [900, 634],
    'loc-finder.webp': [900, 525],
  },
  '/wingstop/mobileapp': {
    'm-checkout-extra.webp': [750, 1624],
    'm-customize.webp': [820, 1863],
    'm-done.webp': [820, 1077],
    'm-eclub.webp': [375, 812],
    'm-flavor-customize.webp': [750, 1624],
    'm-flavors.webp': [820, 3563],
    'm-product.webp': [820, 4267],
  },
  '/wingstop/product': {
    'm-cart.webp': [820, 993],
    'm-checkout.webp': [820, 478],
    'm-product-1.webp': [750, 4028],
    'm-product-2.webp': [750, 1624],
    'm-product-3.webp': [750, 1624],
    'm-product-4.webp': [750, 1624],
  },
  '/wingstop/usability': {
    'step-1-flavors.webp': [750, 4484],
    'step-1b-quantities.webp': [750, 1624],
    'step-2-side.webp': [750, 3418],
    'step-3-drink.webp': [750, 2320],
    'step-4-upgrade.webp': [750, 1624],
    'step-5-review.webp': [750, 4458],
  },
  '/wingstop/ux': {
    'new-desktop.webp': [1400, 1023],
    'old-desktop.webp': [933, 1342],
  },
  '/wingstop/webneeds': {
    'd-careers-corporate.webp': [1280, 2560],
    'd-careers-restaurant.webp': [1280, 2560],
    'd-careers-welcome.webp': [1280, 2560],
    'd-locations.webp': [1280, 2560],
  },
}

export function imgSize(src?: string | null): { width?: number; height?: number } {
  if (!src) return {}
  const cut = src.lastIndexOf('/')
  const size = SIZES[src.slice(0, cut)]?.[src.slice(cut + 1)]
  return size ? { width: size[0], height: size[1] } : {}
}
