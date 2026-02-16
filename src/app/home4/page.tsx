'use client'
import bg from '@/assets/images/bg-4.jpg'
import shop from '@/assets/images/shp04.svg'
import About from '@/components/layout/About'
import Contact from '@/components/layout/Contact'
import Counter from '@/components/layout/Counter'
import CTA from '@/components/layout/CTA'
import CTA2 from '@/components/layout/CTA2'
import Feature from '@/components/layout/Feature'
import Map from '@/components/layout/Map'
import Pricing from '@/components/layout/Pricing'
import Service from '@/components/layout/Service'
import Team from '@/components/layout/Team'
import Testimonial from '@/components/layout/Testimonial'
import Work from '@/components/layout/Work'
import Image from 'next/image'
import Link from 'next/link'
import { Col, Container, Row } from 'react-bootstrap'
import { ReactTyped } from 'react-typed'

const page = () => {
  return (
    <>
      <section className="bg-home" style={{ backgroundImage: `url(${bg.src})` }} id="home">
        <div className="bg-overlay" />
        <div className="home-center">
          <div className="home-desc-center">
            <Container>
              <Row className="justify-content-center">
                <Col lg={10} className="text-center">
                  <div className="title-heading">
                    <h1 className="heading text-white mb-3">
                      <ReactTyped
                        strings={['Robust Business Applications', 'Dynamic Mobile Apps', 'The Perfect Webapp Template']}
                        typeSpeed={200}
                        backSpeed={50}
                        loop
                        className="element"
                      />
                    </h1>
                    <p className="para-desc mx-auto text-white-50">
                      A better way to present your app using fully featured Applock template. Now available on the App Store and Play Store!
                    </p>
                    <div className="mt-4 pt-2">
                      <Link href="" className="btn btn-custom mb-2 me-2">
                        Get Started
                      </Link>
                      <Link href="" className="btn btn-outline-white mb-2">
                        Download now !
                      </Link>
                    </div>
                  </div>
                </Col>
              </Row>
            </Container>
            <Container fluid>
              <Row>
                <div className="home-shape px-0">
                  <Image src={shop} alt="" className="img-fluid mx-auto d-block" />
                </div>
              </Row>
            </Container>
          </div>
        </div>
      </section>
      <About />
      <Service />
      <CTA />
      <Feature />
      <Counter />
      <Work />
      <Testimonial />
      <Pricing />
      <CTA2 />
      <Team />
      <Contact />
      <Map />
    </>
  )
}

export default page
