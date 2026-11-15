import { SiteShell } from '../components/SiteShell'
import { buildMetadata } from '../../lib/metadata'

export const metadata = buildMetadata('da')

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <SiteShell locale="da">{children}</SiteShell>
}
