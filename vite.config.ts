import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import { intro, profile } from './src/content'

// The page's title and description, for search results and link previews, come from the content too.
const pageDetails = {
  name: 'page-details',
  transformIndexHtml: () => [
    { tag: 'title', children: profile.name, injectTo: 'head' as const },
    { tag: 'meta', attrs: { name: 'description', content: intro }, injectTo: 'head' as const },
  ],
}

// The site lives at the root of its domain, so no base path is needed.
export default defineConfig({ plugins: [react(), pageDetails] })
