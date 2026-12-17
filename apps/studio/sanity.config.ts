import {defineConfig, defineSingleton} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'Kuro Tattoo',

  projectId: 't83haq71',
  dataset: 'production',

  plugins: [structureTool(), visionTool()],

  schema: {
    types: schemaTypes,
  },

  document: {
    singletons: [
      defineSingleton({documentId: 'siteSettings', schemaType: 'siteSettings'}),
      defineSingleton({documentId: 'artist', schemaType: 'artist'}),
    ],
  },
})
