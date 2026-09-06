import { Capabilities } from "@/components/Capabilities"
import { ContactBand } from "@/components/ContactBand"
import { Footer } from "@/components/Footer"
import { Grain } from "@/components/Grain"
import { Hero } from "@/components/Hero"
import { Nav } from "@/components/Nav"
import { PageMotion } from "@/components/PageMotion"
import { ProgressBar } from "@/components/ProgressBar"
import { ScrollStory } from "@/components/ScrollStory"
import { WebGLBackdrop } from "@/components/webgl/WebGLBackdrop"

export default function Home() {
  return (
    <>
      <WebGLBackdrop />
      <Grain />
      <ProgressBar />
      <PageMotion>
        <Nav />
        <main id="main">
          <Hero />
          <ScrollStory />
          <Capabilities />
          <ContactBand />
        </main>
        <Footer />
      </PageMotion>
    </>
  )
}
