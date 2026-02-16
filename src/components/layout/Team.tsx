import team1 from '@/assets/images/team/01.jpg'
import team2 from '@/assets/images/team/02.jpg'
import team3 from '@/assets/images/team/03.jpg'
import team4 from '@/assets/images/team/04.jpg'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'
import { Col, Container, Row } from 'react-bootstrap'

type SocialLink = {
  platform: 'instagram' | 'twitter' | 'facebook' | 'linkedin'
}

type TeamMember = {
  name: string
  role: string
  image: StaticImageData
  socials: SocialLink[]
}

const teamMembers: TeamMember[] = [
  {
    name: 'Elise Festa',
    role: 'CEO of Company',
    image: team1,
    socials: [{ platform: 'instagram' }, { platform: 'twitter' }, { platform: 'facebook' }, { platform: 'linkedin' }],
  },
  {
    name: 'John McClane',
    role: 'Co-founder',
    image: team2,
    socials: [{ platform: 'instagram' }, { platform: 'twitter' }, { platform: 'facebook' }, { platform: 'linkedin' }],
  },
  {
    name: 'Paula Mitchell',
    role: 'Lead Designer',
    image: team3,
    socials: [{ platform: 'instagram' }, { platform: 'twitter' }, { platform: 'facebook' }, { platform: 'linkedin' }],
  },
  {
    name: 'Mark Robinson',
    role: 'Creative Developer',
    image: team4,
    socials: [{ platform: 'instagram' }, { platform: 'twitter' }, { platform: 'facebook' }, { platform: 'linkedin' }],
  },
]
const Team = () => {
  return (
    <section className="section bg-light" id="team">
      <Container>
        <Row>
          <Col xs={12}>
            <div className="section-title text-center">
              <i className="mdi mdi-account-multiple text-custom h2" />
              <h4 className="title text-uppercase mt-3 mb-5">Creative Minds</h4>
              <p className="text-muted mx-auto para-desc mb-0">
                Splash your dream color. Bring your home to lively Colors. We make it a priority to offer flexible services to accommodate your needs.
              </p>
            </div>
          </Col>
        </Row>
        <Row>
          {teamMembers.map((member, index) => (
            <Col lg={3} md={6} xs={12} key={index} className="mt-4">
              <div className="team-layout text-center p-2 pl-3 pr-3">
                <Image src={member.image} className="img-fluid mx-auto d-block rounded-pill" alt={member.name} />
                <div className="content">
                  <h4 className="name mt-4 mb-0">{member.name}</h4>
                  <h6 className="designation font-italic text-muted">{member.role}</h6>
                  <ul className="list-unstyled mt-3 social-icon mb-0">
                    {member.socials.map((social, i) => (
                      <li key={i} className="list-inline-item">
                        <Link href="">
                          <i className={`mdi mdi-${social.platform}`} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}

export default Team
