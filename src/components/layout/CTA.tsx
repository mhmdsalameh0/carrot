'use client'
import cta from '@/assets/images/cta.jpg'
import light from '@/assets/images/icon/play-button-light.png'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { Col, Container, Row } from 'react-bootstrap'

const GlightBox = dynamic(() => import('../GlightBox'), { ssr: false })

const CTA = () => {
  return (
    <>
      <section className="section bg-video bg-cta" style={{ background: `url(${cta.src}) fixed center center` }} id="video">
        <div className="bg-overlay bg-overlay-cta" />
        <Container>
          <Row className="justify-content-center text-center">
            <Col xs={12}>
              <h5 className="text-light text-uppercase">How it works. Blog To Log !</h5>
              <GlightBox href="http://vimeo.com/42828845" className="play-btn video-play-icon">
                <Image src={light} className="img-fluid mt-4 pt-2" alt="" width={72} height={72} />
              </GlightBox>
              <h6 className="text-white text-uppercase mt-3">View App Promo</h6>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  )
}

export default CTA
