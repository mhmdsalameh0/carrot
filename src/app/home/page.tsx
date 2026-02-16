import bg from '@/assets/images/bg-1.jpg'
import mobile01 from '@/assets/images/home/mobile01.png'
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

const page = () => {
  return (
    <>
      <section className="bg-home-1" style={{ backgroundImage: `url(${bg.src})` }} id="home">
        <div className="bg-overlay" />
        <div className="home-center">
          <div className="home-desc-center">
            <Container>
              <Row className="align-items-center">
                <Col lg={7} md={6}>
                  <div className="title-heading">
                    <i className="mdi mdi-bookmark-check text-custom h2" />
                    <h1 className="heading text-white mb-3">Best Mobile Apps Showcase</h1>
                    <p className="para-desc text-white-50">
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
                <Col lg={5} md={6} className="mt-4 pt-2">
                  <div className="home-img text-md-end">
                    <Image src={mobile01} className="img-fluid mover-img" alt="" width={298} />
                  </div>
                </Col>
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
