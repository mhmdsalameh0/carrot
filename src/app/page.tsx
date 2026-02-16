import bg from '@/assets/images/bg-3.jpg'
import mobile from '@/assets/images/home/mobile04.png'
import shop from '@/assets/images/shp02.png'
import About from '@/components/layout/About'
import Contact from '@/components/layout/Contact'
import Counter from '@/components/layout/Counter'
import CTA from '@/components/layout/CTA'
import CTA2 from '@/components/layout/CTA2'
import Feature from '@/components/layout/Feature'
import Map from '@/components/layout/Map'
import Pricing from '@/components/layout/Pricing'
import Service from '@/components/layout/Service'
import Work from '@/components/layout/Work'
import Image from 'next/image'
import Link from 'next/link'
import { Col, Container, Row } from 'react-bootstrap'

export default function Home() {
  return (
    <>
      <section className="bg-home home3-hero" style={{ backgroundImage: `url(${bg.src})`, height: 'auto' }} id="home">
        <div className="bg-overlay" />
        <div className="home-center">
          <div className="home-desc-center">
            <Container>
              <Row className="justify-content-center">
                <Col lg={10} className="text-center mt-0 mt-md-5 pt-0 pt-md-5">
                  <div className="title-heading margin-top-100">
                    <h1 className="heading home3-heading text-white mb-3">Carrot In Hand Better Than 10 In Land</h1>
                    <p className="para-desc mx-auto text-white-50">
                      Blog to Log Reinventing The Way Talent Meets Opportunity. Now available on the App Store and Play Store!
                    </p>
                    <div className="mt-4 pt-2">
                      <Link href="" className="btn btn-custom mb-2 me-2">
                        Get Started
                      </Link>
                      <Link href="" className="btn btn-outline-white mb-2">
                        Download now !
                      </Link>
                    </div>
                    <div className="home-dashboard">
                      <Image src={mobile} alt="" className="img-fluid mover-img" />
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
      <Pricing />
      <CTA2 />
      <Contact />
      <Map />
    </>
  )
}
