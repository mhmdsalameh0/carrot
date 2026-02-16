'use client'
import counter from '@/assets/images/counter.jpg'
import { Col, Container, Row } from 'react-bootstrap'
import CountUp from 'react-countup'

const Counter = () => {
  return (
    <>
      <section className="bg-counter" style={{ background: `url(${counter.src}) fixed center center` }}>
        <div className="bg-overlay bg-overlay-counter" />
        <Container>
          <Row id="counter">
            <Col lg={3} md={6} className="p-4">
              <div className="counter-box text-center">
                <div className="counter-icon">
                  <i className="mdi mdi-code-tags text-white" />
                </div>
                <h2 className="counter-value mt-3 text-white">
                  <CountUp start={95} end={1251} duration={10} />
                </h2>
                <h5 className="counter-head text-white">Lines of code</h5>
              </div>
            </Col>
            <Col lg={3} md={6} className="p-4">
              <div className="counter-box text-center">
                <div className="counter-icon">
                  <i className="mdi mdi-heart-outline text-white" />
                </div>
                <h2 className="counter-value mt-3 text-white">
                  <CountUp start={1} end={1853} duration={10} />
                </h2>
                <h5 className="counter-head text-white">Social Sharings</h5>
              </div>
            </Col>
            <Col lg={3} md={6} className="p-4">
              <div className="counter-box text-center">
                <div className="counter-icon">
                  <i className="mdi mdi-progress-download text-white" />
                </div>
                <h2 className="counter-value mt-3 text-white">
                  <CountUp start={11} end={3467} duration={10} />
                </h2>
                <h5 className="counter-head text-white">Total Download</h5>
              </div>
            </Col>
            <Col lg={3} md={6} className="p-4">
              <div className="counter-box text-center">
                <div className="counter-icon">
                  <i className="mdi mdi-star-outline text-white" />
                </div>
                <h2 className="counter-value mt-3 text-white">
                  <CountUp start={15} end={854} duration={10} />
                </h2>
                <h5 className="counter-head text-white">Positive ratings</h5>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  )
}

export default Counter
