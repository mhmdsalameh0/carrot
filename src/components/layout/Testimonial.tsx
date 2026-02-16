'use client'
import client01 from '@/assets/images/client/01.jpg'
import client02 from '@/assets/images/client/02.jpg'
import client03 from '@/assets/images/client/03.jpg'
import client1 from '@/assets/images/client/1.png'
import client2 from '@/assets/images/client/2.png'
import client3 from '@/assets/images/client/3.png'
import client4 from '@/assets/images/client/4.png'
import client5 from '@/assets/images/client/5.png'
import client6 from '@/assets/images/client/6.png'
import test from '@/assets/images/testi.jpg'
import Image, { StaticImageData } from 'next/image'
import { Carousel, CarouselItem, Col, Container, Row } from 'react-bootstrap'

type TestimonialType = {
  name: string
  description: string
  image: StaticImageData
}

const testimonials: TestimonialType[] = [
  {
    name: 'Bert Duharty',
    description:
      "It has roots in a piece of classical Latin literature from 45 BC, making sure there isn't years old. Richard McClintock, a Latin professor atliterature from 45 BC, making sure there isn't years old Hampden-Sydney College in Virginia ",
    image: client01,
  },
  {
    name: 'Jeson Roy',
    description:
      "Literature from 45 BC, making sure there making sure there isn't years old in a piece of classical Latin literature from 45 BC, making sure there isn't years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia ",
    image: client02,
  },
  {
    name: 'Kevin Peterson',
    description:
      "Classical Latin literature from 45 BC, making literature from literature from 45 BC, making sure there making sure there isn't years old sure there isn't years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia ",
    image: client03,
  },
]

const Testimonial = () => {
  return (
    <>
      <section className="section" id="review" style={{ background: `url(${test.src}) fixed center center` }}>
        <div className="bg-overlay" />
        <Container>
          <Row className="justify-content-center">
            <Col lg={10}>
              <div className="text-center testi-icon">
                <i className="mdi mdi-comment-outline text-custom" />
              </div>
              <Carousel id="twitter-testi" className="testi-review" controls={false} indicators={true}>
                {testimonials.map((item, idx) => (
                  <CarouselItem key={idx}>
                    <div className="testimonial text-center ms-3 me-3">
                      <div className="content-review">
                        <p className="review font-italic text-white-50 mt-3">"{item.description}"</p>
                        <h5 className="name mb-1 mt-3 text-light">{item.name}</h5>
                        <Image src={item.image} className="img-fluid rounded-pill img-thumbnail mt-3" alt="" width={85} height={85} />
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </Carousel>
            </Col>
          </Row>
          <Row className="mt-5 text-center">
            <Col lg={2} md={4} xs={6}>
              <Image src={client1} className="img-fluid" alt="" />
            </Col>
            <Col lg={2} md={4} xs={6}>
              <Image src={client2} className="img-fluid" alt="" />
            </Col>
            <Col lg={2} md={4} xs={6}>
              <Image src={client3} className="img-fluid" alt="" />
            </Col>
            <Col lg={2} md={4} xs={6}>
              <Image src={client4} className="img-fluid" alt="" />
            </Col>
            <Col lg={2} md={4} xs={6}>
              <Image src={client5} className="img-fluid" alt="" />
            </Col>
            <Col lg={2} md={4} xs={6}>
              <Image src={client6} className="img-fluid" alt="" />
            </Col>
          </Row>
        </Container>
      </section>
    </>
  )
}

export default Testimonial
