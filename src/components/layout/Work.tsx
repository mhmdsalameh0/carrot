'use client'
import sc1 from '@/assets/images/sc/1.png'
import sc10 from '@/assets/images/sc/10.png'
import sc11 from '@/assets/images/sc/11.png'
import sc12 from '@/assets/images/sc/12.png'
import sc13 from '@/assets/images/sc/13.png'
import carrotLogo from '@/assets/images/icon1.svg'
import sc2 from '@/assets/images/sc/2.png'
import sc3 from '@/assets/images/sc/3.png'
import sc4 from '@/assets/images/sc/4.png'
import sc5 from '@/assets/images/sc/5.png'
import sc6 from '@/assets/images/sc/6.png'
import sc7 from '@/assets/images/sc/7.png'
import sc8 from '@/assets/images/sc/8.png'
import sc9 from '@/assets/images/sc/9.png'
import scmo from '@/assets/images/sc/mo-sc.png'
import Image, { StaticImageData } from 'next/image'
import { Col, Container, Row } from 'react-bootstrap'
import 'swiper/css'
import 'swiper/css/effect-coverflow'
import 'swiper/css/navigation'
import { EffectCoverflow, Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

type SwiperSlideType = {
  image: StaticImageData
}

const sliderImages: SwiperSlideType[] = [
  { image: sc1 },
  { image: sc2 },
  { image: sc3 },
  { image: sc4 },
  { image: sc5 },
  { image: sc6 },
  { image: sc7 },
  { image: sc8 },
  { image: sc9 },
  { image: sc10 },
  { image: sc11 },
  { image: sc12 },
  { image: sc13 },
]

const Work = () => {
  return (
    <>
      <section className="section" id="work">
        <Container>
          <Row>
            <Col xs={12}>
              <div className="section-title text-center">
                <Image src={carrotLogo} alt="Carrot logo" width={72} className="img-fluid" />
                <h4 className="title text-uppercase mt-3 mb-5">Blog To Log</h4>
                <p className="text-muted mx-auto para-desc mb-0">
Our app design delivers a modern, intuitive interface tailored for exceptional digital experiences                </p>
              </div>
            </Col>
          </Row>
          <Row className="justify-content-center mt-4 pt-2">
            <Col xs={12} className="swiper-container">
              <Swiper
                loop={true}
                autoplay={{
                  delay: 2500,
                  disableOnInteraction: false,
                }}
                effect={'coverflow'}
                grabCursor={true}
                centeredSlides={true}
                slidesPerView={4}
                coverflowEffect={{
                  rotate: 50,
                  stretch: 0,
                  depth: 100,
                  modifier: 1,
                  slideShadows: true,
                }}
                navigation={{
                  prevEl: '.swiper-button-prev',
                  nextEl: '.swiper-button-next',
                }}
                modules={[EffectCoverflow, Navigation]}
                className="mySwiper">
                {sliderImages.map((slide, index) => (
                  <SwiperSlide key={index}>
                    <Image src={slide.image} className="img-fluid" alt="" height={495} width={279} />
                  </SwiperSlide>
                ))}
              </Swiper>
              <div className="swiper-button-next">
                <i className="mdi mdi-chevron-right" />
              </div>
              <div className="swiper-button-prev ">
                <i className="mdi mdi-chevron-left" />
              </div>
            </Col>
            <Col lg={5} md={5} xs={12} className="mb-0 mb-md-5 mb-4 mb-sm-0">
              <div className="screenshot-cell">
                <Image src={scmo} className="img-fluid" alt="" width={280} />
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  )
}

export default Work
