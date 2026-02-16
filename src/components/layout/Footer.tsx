'use client'
import Link from 'next/link'
import { SocialIcon } from 'react-social-icons'
import { Col, Container, Row } from 'react-bootstrap'

const Footer = () => {
  return (
    <>
      <footer className="footer bg-dark">
        <Container>
          <Row className="align-items-center">
            <Col lg={4} sm={12}>
              <div className="text-sm-start text-center text-lg-start">
                <p className="mb-0">&copy; {new Date().getFullYear()} Carrot</p>
              </div>
            </Col>

            <Col lg={4} sm={12}>
              <ul className="list-unstyled mb-0 mt-3 mt-lg-0 d-flex justify-content-center gap-3 footer-links">
                <li>
                  <Link href="/privacy-policy">Privacy Policy</Link>
                </li>
                <li>
                  <Link href="/terms-and-conditions">Terms & Conditions</Link>
                </li>
              </ul>
            </Col>

            <Col lg={4} sm={12}>
              <ul className="list-unstyled social-icon social mb-0 mt-4 mt-lg-0 d-flex gap-1 justify-content-center justify-content-lg-end">
                <li className="list-inline-item">
                  <SocialIcon
                    url="https://www.facebook.com/share/1Zc3AQvLfY/?mibextid=wwXIfr"
                    network="facebook"
                    bgColor="transparent"
                    fgColor="#ffffff"
                    target="_blank"
                    style={{ height: 36, width: 36 }}
                  />
                </li>
                <li className="list-inline-item">
                  <SocialIcon
                    url="https://www.instagram.com/carrot.blogtolog?igsh=ZG53aWR3Ym42Ynpo"
                    network="instagram"
                    bgColor="transparent"
                    fgColor="#ffffff"
                    target="_blank"
                    style={{ height: 36, width: 36 }}
                  />
                </li>
                <li className="list-inline-item">
                  <SocialIcon
                    url="https://www.tiktok.com/@carrot.lb?_t=ZS-8zQ0pPMtCdT&_r=1"
                    network="tiktok"
                    bgColor="transparent"
                    fgColor="#ffffff"
                    target="_blank"
                    style={{ height: 36, width: 36 }}
                  />
                </li>
                <li className="list-inline-item">
                  <SocialIcon
                    url="https://www.linkedin.com/company/carrot-lb/"
                    network="linkedin"
                    bgColor="transparent"
                    fgColor="#ffffff"
                    target="_blank"
                    style={{ height: 36, width: 36 }}
                  />
                </li>
                <li className="list-inline-item">
                  <SocialIcon
                    url="https://youtube.com/@carrotlb?si=9G6LZqS0ZgDDcWgF"
                    network="youtube"
                    bgColor="transparent"
                    fgColor="#ffffff"
                    target="_blank"
                    style={{ height: 36, width: 36 }}
                  />
                </li>
              </ul>
            </Col>
          </Row>
        </Container>
      </footer>
    </>
  )
}

export default Footer
