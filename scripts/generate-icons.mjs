import sharp from 'sharp'
import { mkdirSync } from 'fs'

mkdirSync('public/icons', { recursive: true })

await sharp('public/logo.png')
  .resize(192, 192)
  .png()
  .toFile('public/icons/manifest-icon-192.maskable.png')
console.log('✅ Icône 192x192 générée')

await sharp('public/logo.png')
  .resize(512, 512)
  .png()
  .toFile('public/icons/manifest-icon-512.maskable.png')
console.log('✅ Icône 512x512 générée')

await sharp('public/logo.png')
  .resize(180, 180)
  .png()
  .toFile('public/icons/apple-icon-180.png')
console.log('✅ Icône 180x180 générée')

await sharp('public/logo.png')
  .resize(32, 32)
  .png()
  .toFile('public/favicon.ico')
console.log('✅ Favicon généré')