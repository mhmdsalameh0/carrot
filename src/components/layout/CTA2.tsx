import apple from '@/assets/images/apple.png'
import download from '@/assets/images/download.jpg'
import google from '@/assets/images/google.png'
import Image from 'next/image'
import Link from 'next/link'
import { Col, Container, Row } from 'react-bootstrap'

const CTA2 = () => {
  return (
    <>
      <section className="section" style={{ background: `url(${download.src}) fixed center center` }} id="download">
        <div className="bg-overlay bg-overlay-download" />
        <Container>
          <Row>
            <Col xs={12}>
              <div className="section-title text-center">
                <i className="mdi mdi-download text-custom h2" />
                <h4 className="title text-uppercase text-light mt-3 mb-5">App Download</h4>
                <p className="text-white mx-auto para-desc mb-0 fw-bold">
Save time and transform your job search with Carrot. We expertly match your talents and drive with exceptional roles, guiding you to the final step toward the job you truly dream of, while saving time and overcoming obstacles.                </p>
              </div>
            </Col>
          </Row>
          <Row className="justify-content-center">
            <Col md={10}>
              <ul className="list-unstyled mb-0 app-download text-center">
                <li className="list-inline-item">
                  <Link href="">
                    <Image src={apple} className="img-fluid mt-2" alt="" width={198} />
                  </Link>
                </li>
                &nbsp;
                <li className="list-inline-item">
                  <Link href="">
                    <Image src={google} className="img-fluid mt-2" alt="" width={198} />
                  </Link>
                </li>
              </ul>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  )
}

export default CTA2
