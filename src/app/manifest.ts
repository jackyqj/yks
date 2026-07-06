import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: '源筠昇智慧科技 · YKS Intelligence Technology',
    short_name: '源筠昇 YKS',
    description:
      '源筠昇智慧科技专注企业电子化转型、AI 智能化升级与 IT 咨询服务。源起微光，筠承万象。',
    start_url: '/',
    display: 'standalone',
    background_color: '#04101c',
    theme_color: '#071a2b',
    lang: 'zh-CN',
    icons: [
      {
        src: '/YKS.webp',
        sizes: 'any',
        type: 'image/webp',
        purpose: 'any',
      },
    ],
  }
}
