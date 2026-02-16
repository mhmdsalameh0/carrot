import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'

const Map = () => {
  return (
    <>
      <section className="bg-dark">
        <Container fluid>
          <Row>
            <Col xs={12} className="p-0">
              <div className="map">
                <iframe
                  src="https://www.google.com/maps?q=Lebanon&output=embed"
                  style={{ border: 0 }}
                  allowFullScreen
                />
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  )
}

export default Map
