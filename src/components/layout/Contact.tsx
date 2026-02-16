import { Col, Container, Form, Row } from 'react-bootstrap'

const Contact = () => {
  return (
    <>
      <section className="section" id="contact">
        <Container>
          <Row>
            <Col xs={12}>
              <div className="section-title text-center">
                <i className="mdi mdi-phone text-custom h2" />
                <h4 className="title text-uppercase mt-3 mb-5">Contact us</h4>
                <p className="text-muted mx-auto para-desc mb-0">
Our team is ready to assist you with any questions or issues.                </p>
              </div>
            </Col>
          </Row>
          <Row className="justify-content-center mt-4 pt-2">
            <Col lg={12}>
              <div className="custom-form contact-pro mb-sm-30">
                <div id="message" />
                <Form method="post" action="" name="contact-form" id="contact-form">
                  <Row>
                    <Col lg={4} md={6}>
                      <div className="form-group position-relative mb-4">
                        <label htmlFor="name" className="form-label">Full Name</label>
                        <input name="name" id="name" type="text" className="form-control" placeholder="Your Name :" />
                      </div>
                    </Col>
                    <Col lg={4} md={6}>
                      <div className="form-group position-relative mb-4">
                        <label htmlFor="email" className="form-label">Email Address</label>
                        <input name="email" id="email" type="email" className="form-control" placeholder="Your email :" />
                      </div>
                    </Col>
                    <Col lg={4} md={12}>
                      <div className="form-group position-relative mb-4">
                        <label htmlFor="subject" className="form-label">Subject</label>
                        <input name="subject" id="subject" className="form-control" placeholder="Your subject :" />
                      </div>
                    </Col>
                    <Col md={12}>
                      <div className="form-group position-relative mb-4">
                        <label htmlFor="comments" className="form-label">Message</label>
                        <textarea name="comments" id="comments" rows={4} className="form-control" placeholder="Your Message :" />
                      </div>
                    </Col>
                  </Row>
                  <Row>
                    <Col sm={12} className="text-center">
                      <input type="submit" id="submit" name="send" className="submitBnt btn btn-custom w-100" defaultValue="Submit Message" />
                      <div id="simple-msg" />
                    </Col>
                  </Row>
                </Form>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  )
}

export default Contact
