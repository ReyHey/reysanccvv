import { getDictionary } from '../../../lib/dictionaries'
import {
  ogImageContentType,
  ogImageSize,
  renderOgImage,
} from '../../components/og-image'

export const alt = getDictionary('en').meta.ogImageAlt
export const size = ogImageSize
export const contentType = ogImageContentType

export default function Image() {
  return renderOgImage('en')
}
