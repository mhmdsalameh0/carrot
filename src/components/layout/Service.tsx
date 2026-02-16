import img from '@/assets/images/features.png'
import carrotLogo from '@/assets/images/icon1.svg'
import Image from 'next/image'
import { Col, Container, Row } from 'react-bootstrap'

const Service = () => {
  return (
    <>
      <section className="section bg-light dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300" id="services">
        <Container>
          <Row>
            <Col xs={12}>
              <div className="section-title text-center">
                <Image src={carrotLogo} alt="Carrot logo" width={72} className="img-fluid" />
                <h4 className="title text-uppercase mt-3 mb-5">App's Features</h4>
                <p className="text-muted mx-auto para-desc mb-0">
                 Whether you’re looking for a bold statement or a subtle refresh, we provide the expert guidance needed to make your space truly yours.
                </p>
              </div>
            </Col>
          </Row>

          <Row className="services align-items-center">
            <Col lg={4} md={6}>
              <div className="core-service">
                <div className="core-service-content mt-4 pt-2 fea-right text-end">
                  <div className="icon ms-4 mt-4">
                    <i className="mdi mdi-account-group-outline" />
                  </div>
                  <div className="content">
                    <h4 className="title mb-2">Connection</h4>
                    <p className="text-muted mb-0">We aim to build meaningful relationships. We are more than a platform; we are a community that facilitates genuine connections between people. We believe that a strong, lasting match is about more than just skills, it's about shared values and human connection.</p>
                  </div>
                </div>
                <div className="core-service-content mt-4 pt-2 fea-right text-end">
                  <div className="icon ms-4 mt-4">
                    <i className="mdi mdi-eye-outline" />
                  </div>
                  <div className="content">
                    <h4 className="title mb-2">Transparency</h4>
                    <p className="text-muted mb-0">We foster an open and honest environment. Our platform and services are designed to provide clear, complete information, reducing the guesswork in hiring and ensuring that both job seekers and companies have acomprehensive view of the opportunity and the individual.</p>
                  </div>
                </div>
                <div className="core-service-content mt-4 pt-2 fea-right text-end">
                  <div className="icon ms-4 mt-4">
                    <i className="mdi mdi-rocket" />
                  </div>
                  <div className="content">
                    <h4 className="title mb-2">Empowerment</h4>
                    <p className="text-muted mb-0">We are dedicated to providing candidates with the tools and confidence to tell their unique stories. We also empower employers with the insights they need to make informed, unbiased hiring decisions, giving them a deeper understanding of each candidate.</p>
                  </div>
                </div>
              </div>
            </Col>
            <Col lg={4} className="mt-4 pt-2 core-service-img">
              <div className="ms-lg-4 me-lg-4">
                <Image src={img} className="img-fluid mx-auto" data-aos="zoom-in-down" alt="" />
              </div>
            </Col>
            <Col lg={4} md={6}>
              <div className="core-service">
                <div className="core-service-content mt-4 pt-2 fea-left">
                  <div className="icon me-4 mt-4">
                    <i className="mdi mdi-shield-check-outline" />
                  </div>
                  <div className="content">
                    <h4 className="title mb-2">Authenticity</h4>
                    <p className="text-muted mb-0">We believe that the best professional connections are built on genuine self-expression. We champion the use of digital storytelling to reveal the real person behind the qualifications, allowing candidates to present their authentic selves and employers to find a genuine culture fit.</p>
                  </div>
                </div>
                <div className="core-service-content mt-4 pt-2 fea-left">
                  <div className="icon me-4 mt-4">
                    <i className="mdi mdi-lightbulb-on-outline" />
                  </div>
                  <div className="content">
                    <h4 className="title mb-2">Innovation</h4>
                    <p className="text-muted mb-0">We challenge the status quo of traditional recruiting. We are committed to pioneering new technologies and creative solutions that enhance the hiring experience for everyone, pushing the industry forward with tools like video and blogging.</p>
                  </div>
                </div>
                <div className="core-service-content mt-4 pt-2 fea-left">
                  <div className="icon me-4 mt-4">
                    <i className="mdi mdi-tune-vertical" />
                  </div>
                  <div className="content">
                    <h4 className="title mb-2">Optimization</h4>
                    <p className="text-muted mb-0">Harnessing advanced workflows to maximize output and minimize effort We continuously evolve our systems to provide a faster, smarter, and more efficient user journey</p>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  )
}

export default Service
