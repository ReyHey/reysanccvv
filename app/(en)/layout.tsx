import { SiteShell } from '../components/SiteShell'
import { buildMetadata } from '../../lib/metadata'

export const metadata = buildMetadata('en')

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <SiteShell locale="en">{children}</SiteShell>
}
