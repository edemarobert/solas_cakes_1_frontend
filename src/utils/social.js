// Social Media Integration

export const socialMedia = {
  facebook: 'https://facebook.com/solascakes',
  instagram: 'https://instagram.com/solascakes',
  whatsapp: 'https://wa.me/256700000000',
  twitter: 'https://twitter.com/solascakes',
  tiktok: 'https://tiktok.com/@solascakes',
  youtube: 'https://youtube.com/@solascakes'
}

// Instagram Feed Integration (using Instagram Graph API)
export const instagramConfig = {
  accessToken: import.meta.env.VITE_INSTAGRAM_ACCESS_TOKEN || '',
  instagramBusinessAccountId: import.meta.env.VITE_INSTAGRAM_BUSINESS_ID || '',
  hashtags: ['#SolasCakes', '#CustomCakes', '#EventPlanning', '#CakeDesign', '#UgandaEvents'],
  feedUrl: 'https://www.instagram.com/solascakes/'
}
