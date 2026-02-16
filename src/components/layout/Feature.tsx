import carrotLogo from '@/assets/images/icon1.svg'
import hori from '@/assets/images/mobile-hori.png'
import Image from 'next/image'
import { Col, Container, Row } from 'react-bootstrap'

const Feature = () => {
  return (
    <>
      <section className="section bg-white dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
        <Container>
          <Row>
            <Col xs={12}>
              <div className="section-title text-center">
                <Image src={carrotLogo} alt="Carrot logo" width={72} className="img-fluid" unoptimized />
                <h4 className="title text-uppercase mt-3 mb-5">The App Is Available For</h4>
                <p className="text-muted mx-auto para-desc mb-0">
                  To lead the future of talent acquisition by making professional identity and career stories accessible, engaging, and authentic for all candidates, employers and companies
                </p>
              </div>
            </Col>
          </Row>

          <Row>
            <Col md={4} className="mt-4 pt-2">
              <div className="device-feature device-border text-center">
                <div className="icon mb-4 position-relative d-inline-block">
                  <i className="mdi mdi-tshirt-crew-outline" />
                </div>
                <div className="content">
                  <h4 className="title fw-bold mb-3">Organize Your Appearance </h4>
                  <p className="text-muted">
                   Formal or Semi-Formal
                  </p>
                </div>
              </div>
            </Col>

            <Col md={4} className="mt-4 pt-2">
              <div className="device-feature device-border text-center">
                <div className="icon mb-4 position-relative d-inline-block">
                  <i className="mdi mdi-video-outline" />
                </div>
                <div className="content">
                  <h4 className="title fw-bold mb-3">Record Your V-CV Or V-Profile</h4>
                  <p className="text-muted">Will Reflects Your True Identity
                    
                  </p>
                </div>
              </div>
            </Col>

            <Col md={4} className="mt-4 pt-2">
              <div className="device-feature text-center">
                <div className="icon mb-4 position-relative d-inline-block">
                  <i className="mdi mdi-auto-fix" />
                </div>
                <div className="content">
                  <h4 className="title fw-bold mb-3">AI-Option</h4>
                  <p className="text-muted">Format, Video Editing, Captions, Background

            
                  </p>
                </div>
              </div>
            </Col>

            <Col md={6} className="mt-4 pt-2">
              <div className="device-feature device-border text-center">
                <div className="icon mb-4 position-relative d-inline-block">
                  <i className="mdi mdi-cloud-upload-outline" />
                </div>
                <div className="content">
                  <h4 className="title fw-bold mb-3">Upload</h4>
                  <p className="text-muted">
                   Share Your Success Story & Business Journey
                  </p>
                </div>
              </div>
            </Col>

            <Col md={6} className="mt-4 pt-2">
              <div className="device-feature text-center">
                <div className="icon mb-4 position-relative d-inline-block">
                  <i className="mdi mdi-account-group-outline" />
                </div>
                <div className="content">
                  <h4 className="title fw-bold mb-3">Interactions</h4>
                  <p className="text-muted">
                    Likes, Comments, Shares, Saves, Reposts, Mentions, Tags, Followers, Follows, Views, Clicks, Reactions, Messages(DMs), Ratings, Reviews
                  </p>
                </div>
              </div>
            </Col>
          </Row>

          <Row className="justify-content-center mt-5 pt-2">
            <Col xs={9}>
              <Image src={hori} className="img-fluid mover-img" alt="" />
            </Col>
          </Row>
        </Container>
      </section>
    </>
  )
}

export default Feature
