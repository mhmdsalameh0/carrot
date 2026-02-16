import bg from '@/assets/images/bg-5.jpg'
import shop from '@/assets/images/shp05.png'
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
      <section className="bg-home" style={{ backgroundImage: `url(${bg.src})` }} id="home">
        <div className="bg-overlay" />
        <div className="home-center">
          <div className="home-desc-center">
            <Container>
              <Row className="align-items-center">
                <Col lg={8} md={6}>
                  <div className="title-heading">
                    <i className="mdi mdi-bookmark-check text-custom h2" />
                    <h1 className="heading text-white mb-3">Learn Anytime and Everywhere</h1>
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
                <Col lg={4} md={6} className="mt-4 pt-2">
                  <div className="bg-white index-form rounded p-4 mt-5">
                    <h4 className="text-capitalize text-center font-weight-normal">Get Started For Free</h4>
                    <p className="text-muted text-center">A better way to present your app using fully featured Applock template.</p>
                    <form className="login-form mt-4">
                      <Row>
                        <Col lg={12}>
                          <div className="form-group mb-3">
                            <label className="form-label">
                              Name <span className="text-danger">*</span>
                            </label>
                            <input name="name" id="name3" type="text" className="form-control" placeholder="Name" required />
                          </div>
                        </Col>
                        <Col lg={12}>
                          <div className="form-group mb-3">
                            <label className="form-label">
                              Email <span className="text-danger">*</span>
                            </label>
                            <input type="email" id="email3" className="form-control" placeholder="Email" name="email" required />
                          </div>
                        </Col>
                        <Col lg={12}>
                          <div className="form-group mb-3">
                            <label className="form-label">
                              Password <span className="text-danger">*</span>
                            </label>
                            <input type="password" className="form-control" placeholder="Password" required />
                          </div>
                        </Col>
                        <Col lg={12}>
                          <div className="form-group">
                            <div className="form-check custom-checkbox">
                              <input type="checkbox" className="form-check-input" id="customCheck1" />
                              <label className="form-check-label" htmlFor="customCheck1">
                                Remember me
                              </label>
                            </div>
                          </div>
                        </Col>
                        <Col lg={12} className="mb-0 mt-3">
                          <button className="btn btn-custom w-100">Sign in</button>
                        </Col>
                      </Row>
                    </form>
                  </div>
                </Col>
              </Row>
            </Container>
            <div className="home-shape">
              <Image src={shop} alt="" className="img-fluid mx-auto d-block" />
            </div>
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
