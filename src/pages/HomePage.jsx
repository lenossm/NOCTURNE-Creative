import PageShell from '../components/layout/PageShell'
import Footer from '../components/layout/Footer'
import Hero from '../components/home/Hero'
import SelectedWork from '../components/home/SelectedWork'
import StudioStatement from '../components/home/StudioStatement'
import Capabilities from '../components/home/Capabilities'
import StudioFeature from '../components/home/StudioFeature'
import OutdoorFeature from '../components/home/OutdoorFeature'
import MediaFeature from '../components/home/MediaFeature'
import ContactTransition from '../components/home/ContactTransition'

export default function HomePage() {
  return (
    <PageShell
      title="Nocturne — Creative Production Studio"
      description="Nocturne is a creative production studio for film, motion, sound, studio, outdoor and media."
    >
      <Hero />
      <SelectedWork />
      <StudioStatement />
      <Capabilities />
      <StudioFeature />
      <OutdoorFeature />
      <MediaFeature />
      <ContactTransition />
      <Footer />
    </PageShell>
  )
}
