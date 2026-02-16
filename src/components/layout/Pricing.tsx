import Link from 'next/link'
import { Col, Container, Row } from 'react-bootstrap'

const plans = [
  {
    title: 'Starter',
    subtitle: 'Suitable for starter',
    price: 'Free',
    period: '',
    color: 'dark',
    class: 'pt-4 pb-4',
    features: ['Full Access', 'Source Files', '100 User Accounts', '1 Year License', 'Email Support'],
    btnClass: 'btn-dark',
  },
  {
    title: 'Advance',
    subtitle: 'Suitable for Regular',
    price: '$09.99',
    period: '/ Month',
    color: 'dark',
    class: 'pt-4 pb-4',
    features: ['Full Access', 'Source Files', '100 User Accounts', '1 Year License', 'Email Support'],
    btnClass: 'btn-dark',
  },
  {
    title: 'Ultimate',
    subtitle: 'Suitable for Business',
    price: '$39.99',
    period: '/ Month',
    color: 'custom',
    class: 'pt-5 pb-5',
    features: ['Full Access', 'Source Files', '100 User Accounts', '1 Year License', 'Email Support'],
    btnClass: 'btn-custom',
  },
  {
    title: 'Insane',
    subtitle: 'Suitable for Premium',
    price: '$49.99',
    period: '/ Month',
    color: 'dark',
    class: 'pt-4 pb-4',
    features: ['Full Access', 'Source Files', '100 User Accounts', '1 Year License', 'Email Support'],
    btnClass: 'btn-dark',
  },
]

const Pricing = () => {
  return (
    <section className="section" id="price">
      <Container>
        <Row>
          <Col xs={12}>
            <div className="section-title text-center">
              <i className="mdi mdi-shopping text-custom h2" />
              <h4 className="title text-uppercase mt-3 mb-5">App's Pricing</h4>
              <p className="text-muted mx-auto para-desc mb-0">
                Splash your dream color. Bring your home to lively colors. We make it a priority to offer flexible services to accommodate your needs.
              </p>
            </div>
          </Col>
        </Row>
        <Row className="align-items-center">
          {plans.map((plan, index) => (
            <Col lg={3} md={6} xs={12} key={index} className="mt-4 pt-2" data-aos="fade-up">
              <div className="pricing-table text-center bg-light">
                <div className={`price-header bg-${plan.color} pt-5 pb-5`}>
                  <h3 className="price-title text-white text-uppercase">{plan.title}</h3>
                  <p className="mb-0 text-white">{plan.subtitle}</p>
                </div>
                <div className={`price-value ${plan.class} position-relative`}>
                  <div className="price-lable">
                    <h4 className="mb-0">{plan.price}</h4> {plan.period}
                  </div>
                </div>
                <div className="pricing-features text-start">
                  <ul className="list-unstyled border-bottom p-4 mb-0">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="border-0">
                        <i className={`mdi mdi-check ${plan.color === 'custom' ? 'text-custom' : ''} me-3`} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="price-button text-center p-4">
                    <Link href="" className={`${plan.btnClass} btn w-100`}>
                      Buy Now
                    </Link>
                  </div>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}

export default Pricing
