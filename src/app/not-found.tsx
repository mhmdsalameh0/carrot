import logo from '@/assets/images/icon1.svg'
import bg from '@/assets/images/bg-3.jpg'
import Image from 'next/image'
import Link from 'next/link'
import { Col, Container, Row } from 'react-bootstrap'

export default function NotFound() {
  return (
    <section className="section bg-home not-found-page" style={{ backgroundImage: `url(${bg.src})` }}>
      <div className="bg-overlay" />
      <Container>
        <Row className="justify-content-center">
          <Col lg={8} md={10}>
            <div className="not-found-card text-center">
              <Image src={logo} alt="Carrot logo" width={56} className="img-fluid mb-3" />
              <p className="not-found-code mb-2">404</p>
              <h1 className="title text-uppercase mb-3">Page Not Found</h1>
              <p className="text-muted mx-auto mb-4">
                The page you are looking for does not exist or has been moved. Let&apos;s get you back to the right place.
              </p>
              <div className="d-flex flex-wrap justify-content-center gap-3">
                <Link href="/" className="btn btn-custom">
                  Back To Home
                </Link>
                <Link href="/#contact" className="btn btn-support">
                  Contact Support
                </Link>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}
