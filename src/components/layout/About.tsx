'use client'
import React, { useEffect, useRef, useState } from 'react'
import about1 from '@/assets/images/ab01.png'
import about2 from '@/assets/images/ab02.png'
import carrotLogo from '@/assets/images/icon1.svg'
import Image from 'next/image'
import { Col, Container, Row } from 'react-bootstrap'

const VISION_POINTS = [
  "Innovative Approach - Transforming CV's and company profiles into engaging video stories.",
  'Visibility & Reach - Boosted campaigns to connect with the right audience.',
  'Professional Quality - Studio shooting and on-site filming tailored to your needs.',
  'Your one-stop Website for numerous solutions.',
  'Future-Oriented - Starting in Lebanon, scaling to the world.',
]

const About = () => {
  const [showMission, setShowMission] = useState(false)
  const [typedText, setTypedText] = useState('')
  const typingTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const fullText =
    'chance to present their personalities, skills, and ambitions in a way that truly resonates and help businesses showcase their culture, values, and opportunities through professional, engaging video content. Founded in Lebanon and with global ambitions, Carrot is redefining how professionals and companies connect.'
  const [showVision, setShowVision] = useState(false)
  const [typedVision, setTypedVision] = useState<string[]>([])
  const visionTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const visionPoints = VISION_POINTS
  useEffect(() => {
    if (!showMission) {
      if (typingTimerRef.current) {
        clearInterval(typingTimerRef.current)
        typingTimerRef.current = null
      }
      setTypedText('')
      return
    }

    let index = 0
    typingTimerRef.current = setInterval(() => {
      index += 1
      setTypedText(fullText.slice(0, index))
      if (index >= fullText.length && typingTimerRef.current) {
        clearInterval(typingTimerRef.current)
        typingTimerRef.current = null
      }
    }, 18)

    return () => {
      if (typingTimerRef.current) {
        clearInterval(typingTimerRef.current)
        typingTimerRef.current = null
      }
    }
  }, [showMission, fullText])

  useEffect(() => {
    if (!showVision) {
      if (visionTimerRef.current) {
        clearInterval(visionTimerRef.current)
        visionTimerRef.current = null
      }
      setTypedVision([])
      return
    }

    const remaining = visionPoints.slice(2)
    const buffer = remaining.map(() => '')
    let itemIndex = 0
    let charIndex = 0

    visionTimerRef.current = setInterval(() => {
      if (itemIndex >= remaining.length) {
        if (visionTimerRef.current) {
          clearInterval(visionTimerRef.current)
          visionTimerRef.current = null
        }
        return
      }

      const current = remaining[itemIndex]
      charIndex += 1
      buffer[itemIndex] = current.slice(0, charIndex)
      setTypedVision([...buffer])

      if (charIndex >= current.length) {
        itemIndex += 1
        charIndex = 0
      }
    }, 18)

    return () => {
      if (visionTimerRef.current) {
        clearInterval(visionTimerRef.current)
        visionTimerRef.current = null
      }
    }
  }, [showVision])
  return (
    <>
      <section className="section">
        <Container>
          <Row className="align-items-center">
            <Col md={5}>
              <Image src={about1} className="img-fluid about-picture" data-aos="fade-right" alt="" />
            </Col>
            <Col md={7} className="mt-4 mt-sm-0 pt-2 pt-sm-0">
              <div className="about-app ms-lg-4">
                <Image src={carrotLogo} alt="Carrot logo" className="about-icon img-fluid" />
                <h4 className="title text-uppercase mt-2 mb-3">Our Mission: <br />We Believe That Stories Are Stronger Than Text</h4>
                <p className="text-muted">
                  Is to replace the traditional written CV with the Video CV (V-CV), and the static company profile with a dynamic Video Profile (V-Profile). We give candidates the
                  <span className={`mission-more ${showMission ? 'is-open' : ''}`}>{showMission ? ` ${typedText}` : ''}</span>
                </p>
                <button
                  type="button"
                  className="btn btn-custom mt-2"
                  onClick={() => setShowMission((v) => !v)}
                  aria-expanded={showMission}
                >
                  {showMission ? 'Show Less' : 'Learn More'}
                </button>
              </div>
            </Col>
          </Row>
          <Row className="mt-5 align-items-center">
            <Col md={7} className="mt-4 mt-sm-0 pt-2 pt-sm-0 order-2 order-md-1">
              <div className="about-app me-lg-4">
                <Image src={carrotLogo} alt="Carrot logo" className="about-icon img-fluid" />
                <h4 className="title text-uppercase mt-2 mb-0">Our Vision:</h4>
                <h4 className="title text-uppercase mt-0 mb-3">Why Choose Carrot</h4>
                <p className="text-muted"></p>
                <ol className={`vision-list ${showVision ? 'is-open' : ''}`}>
                  {visionPoints.map((point, idx) => {
                    const typed = idx < 2 ? point : showVision ? typedVision[idx - 2] || '' : ''
                    const isVisible = idx < 2 || typed.length > 0
                    return (
                      <li key={idx} className={isVisible ? 'is-visible' : ''}>
                        {typed}
                      </li>
                    )
                  })}
                </ol>
                <button
                  type="button"
                  className="btn btn-custom mt-2"
                  onClick={() => setShowVision((v) => !v)}
                  aria-expanded={showVision}
                >
                  {showVision ? 'Show Less' : 'Learn More'}
                </button>
              </div>
            </Col>
            <Col md={5} className="order-1 order-md-2">
              <Image src={about2} className="img-fluid about-picture about-picture--alt" data-aos="fade-left" alt="" />
            </Col>
          </Row>
        </Container>
      </section>
    </>
  )
}

export default About



