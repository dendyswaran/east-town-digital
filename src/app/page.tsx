import { PageMotion } from '@/components/PageMotion'

import { Nav } from '@/components/Nav'

import { Hero } from '@/components/Hero'

import { Work } from '@/components/Work'

import { Capabilities } from '@/components/Capabilities'

import { ContactBand } from '@/components/ContactBand'

import { Footer } from '@/components/Footer'



export default function Home() {

  return (

    <PageMotion>

      <Nav />

      <main id="main">

        <Hero />

        <Work />

        <Capabilities />

        <ContactBand />

      </main>

      <Footer />

    </PageMotion>

  )

}

