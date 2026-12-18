
import { useRef, useState } from 'react'
import {
  motion,
  MotionConfig,
  useScroll,
  useSpring,
} from 'framer-motion'
import {
  Menu,
  X,
  ArrowUpRight,
  Mail,
  Code2,
  Database,
  Monitor,
  Globe,
  GraduationCap,
  UserRound,
  MapPin,
  Phone,
  Laptop,
  CalendarDays,
  Layers,
  MessageCircle,
} from 'lucide-react'
import ScrollProgress from './components/ScrollProgress.jsx'
import CursorGlow from './components/CursorGlow.jsx'
import Magnetic from './components/Magnetic.jsx'
import TiltCard from './components/TiltCard.jsx'
import SplitText from './components/SplitText.jsx'
import useActiveSection from './hooks/useActiveSection.js'
import './animations.css'

const heroContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
}

const heroItem = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

const imageReveal = {
  hidden: { clipPath: 'inset(0 0 100% 0 round 12px)' },
  visible: {
    clipPath: 'inset(0 0 0% 0 round 12px)',
    transition: { duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
}

const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0 },
}

const fadeRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0 },
}

const skills = [
  {
    icon: Code2,
    title: 'Frontend Development',
    description:
      'Basic knowledge of creating responsive and interactive web interfaces.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    icon: Monitor,
    title: 'Programming Languages',
    description:
      'Familiar with programming fundamentals and developing basic applications.',
    technologies: ['PHP', 'TypeScript'],
  },
  {
    icon: Globe,
    title: 'Backend Development',
    description:
      'Basic knowledge of server-side development and application backends.',
    technologies: ['Node.js', 'Express.js'],
  },
  {
    icon: Database,
    title: 'Database Management',
    description:
      'Familiar with organizing information and working with databases.',
    technologies: ['MySQL', 'Supabase'],
  },
  {
    icon: Laptop,
    title: 'Development Tools',
    description:
      'Familiar with tools used for coding, local development, and version control.',
    technologies: ['VS Code', 'Git', 'GitHub', 'XAMPP'],
  },
  {
    icon: Layers,
    title: 'Design and Productivity',
    description:
      'Familiar with creating layouts, visual materials, and digital content.',
    technologies: ['Figma', 'Canva'],
  },
]

const projects = [
  {
    number: '01',
    title: 'ETEEAP Online Application and Alumni System',
    type: 'Academic Project',
    image:
      '/images/eteeap-homepage.png',
    description:
      'An academic system project for La Consolacion College Bacolod designed to support online ETEEAP applications and alumni-related processes. It focuses on application management, document submission, and organized information handling.',
    technologies: [
      'React',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'Supabase',
    ],
    link: 'https://eteeap-nextv.vercel.app/',
    linkLabel: 'Visit Website',
  },
  {
    number: '02',
    title: 'Tattoo Scheduling System',
    type: 'Academic Project',
    image:
      '/images/tattoo-scheduling.png',
    description:
      'A system concept focused on organizing tattoo appointment scheduling and managing booking information through a digital platform.',
    technologies: ['Web Development', 'Database', 'System Design'],
  },
  {
    number: '03',
    title: 'Footwear Mobile App UI Design',
    type: 'Figma UI Design',
    image:
      '/images/footwear-login.jpeg',
    description:
      'A mobile application interface design for a footwear concept. It includes a landing page, sign-up screen, and login screen, with a focus on a clear and user-friendly layout.',
    technologies: ['Figma', 'UI Design', 'Mobile App Design'],
    link:
      'https://www.figma.com/proto/hvRr0rhVBLC2hwSWch8qim/loginform?node-id=3-5&p=f&t=sGQkDq8kn5O348CU-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3%3A5',
    linkLabel: 'View Figma Prototype',
  },
  {
    number: '04',
    title: 'Automotive Website Home Page',
    type: 'Website UI Prototype',
    image:
      '/images/automotive-home.jpeg',
    description:
      'A luxury automotive website home page concept featuring a vehicle hero image, navigation menu, brand presentation, and a Discover call-to-action.',
    technologies: ['Figma', 'Web Design', 'UI Design'],
    link:
      'https://www.figma.com/proto/wrUDkYDpLm0lUkjGpB9JkG/home-screen?node-id=1-2&node-type=canvas&t=hjmBRNPetTF9xgSh-1&scaling=contain&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=4%3A85',
    linkLabel: 'View Figma Prototype',
  },
  {
    number: '05',
    title: 'Automotive Infotainment System UI',
    type: 'Automotive UI Prototype',
    image:
      '/images/automotive-infotainment.jpeg',
    description:
      'A vehicle infotainment interface concept featuring music playlists, recently played content, navigation access, and media controls.',
    technologies: ['Figma', 'Interface Design', 'Prototyping'],
    link:
      'https://www.figma.com/proto/8tbFE59QduU53N45lHkPxT/Untitled?node-id=4-87&node-type=canvas&t=h7pyhyHSorCItkhi-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A2',
    linkLabel: 'View Figma Prototype',
  },
  {
    number: '06',
    title: 'Weather Mobile App UI',
    type: 'Mobile App UI Prototype',
    image:
      '/images/weather-app.jpeg',
    description:
      'A mobile weather application interface concept displaying current temperature, weather conditions, air quality information, and a multi-day forecast.',
    technologies: ['Figma', 'Mobile UI Design', 'Prototyping'],
    link:
      'https://www.figma.com/proto/PM8GezWThlsMZOMwv5hqQv/Untitled?node-id=3-30&node-type=canvas&t=lbSUtIHvs46vlhHj-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3%3A30',
    linkLabel: 'View Figma Prototype',
  },
  {
    number: '07',
    title: 'Pawpaluxe Pet Shop Home Page Design',
    type: 'Web / Graphic Design',
    image:
      '/images/pawpaluxe-banner.gif',
    description:
      'A promotional home page banner design for a pet shop concept. It features a pet product, brand introduction, social media details, and a shopping call-to-action.',
    technologies: ['Photoshop', 'Web Design', 'Graphic Design'],
  },
]

const education = [
  {
    level: 'Elementary',
    school: 'Abuanan Elementary School',
    location: 'Bago City',
    year: '2016 – 2017',
  },
  {
    level: 'Junior High School',
    school: 'Ramon Torres Dulao National High School',
    location: 'Bago City',
    year: '2020 – 2021',
  },
  {
    level: 'Senior High School',
    school: 'i-Tech Computer Education',
    location: 'Bago City',
    year: '2022 – 2023',
  },
  {
    level: 'College',
    school: 'La Consolacion College Bacolod',
    location: 'Bacolod City',
    year: '2023 – Present',
    course: 'Bachelor of Science in Information Technology',
    status: '4th Year Undergraduate',
  },
]

const navigation = [
  'Home',
  'About',
  'Skills',
  'Projects',
  'Education',
  'Contact',
]

const sectionIds = navigation.map((item) => item.toLowerCase())

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const activeSection = useActiveSection(sectionIds)
  const timelineRef = useRef(null)
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 60%'],
  })
  const timelineScale = useSpring(timelineProgress, {
    stiffness: 100,
    damping: 24,
  })

  const closeMenu = () => setMenuOpen(false)

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <CursorGlow />
      <div className="ambient-floats" aria-hidden="true">
        <span className="ambient-orb orb-one"></span>
        <span className="ambient-orb orb-two"></span>
        <span className="ambient-orb orb-three"></span>
        <span className="ambient-ring ring-one"></span>
        <span className="ambient-ring ring-two"></span>
        <span className="ambient-particle particle-one"></span>
        <span className="ambient-particle particle-two"></span>
        <span className="ambient-particle particle-three"></span>
        <span className="ambient-spark spark-one">✦</span>
        <span className="ambient-spark spark-two">✧</span>
        <span className="ambient-spark spark-three">✦</span>
      </div>

      {/* NAVIGATION */}
      <header className="navbar">
        <div className="container nav-inner">
          <img
            src="/images/logo.png"
            alt="Evelyn Gubaton Logo"
            className="site-logo"
          />

          <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {navigation.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={activeSection === item.toLowerCase() ? 'active' : ''}
                onClick={closeMenu}
              >
                {item}
              </a>
            ))}
          </nav>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="container hero-layout">
            <motion.div
              className="hero-content"
              initial="hidden"
              animate="visible"
              variants={heroContainer}
            >
              <motion.p className="eyebrow" variants={heroItem}>
                <span className="status-dot"></span>
                Aspiring IT Professional
              </motion.p>

              <h1>
                <SplitText text="Hello, I'm" />
                <br />
                <SplitText text="Evelyn Gubaton." gradient />
              </h1>

              <motion.h2 className="hero-subtitle" variants={heroItem}>
                BS Information Technology Student
              </motion.h2>

              <motion.p className="hero-description" variants={heroItem}>
                I'm an Information Technology student who enjoys exploring
                technology, creative design, and digital solutions. I love
                turning ideas into meaningful digital experiences through
                thoughtful design and continuous learning.
              </motion.p>

              <motion.div className="button-row" variants={heroItem}>
                <Magnetic>
                  <a href="#projects" className="primary-button">
                    Explore My Work
                    <ArrowUpRight size={18} />
                  </a>
                </Magnetic>

                <Magnetic>
                  <a href="#contact" className="secondary-button">
                    Contact Me
                    <Mail size={17} />
                  </a>
                </Magnetic>
              </motion.div>

              <motion.div className="hero-social" variants={heroItem}>
                <a
                  href="https://github.com/evelyn-hue"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub <ArrowUpRight size={14} />
                </a>

                <a
                  href="https://www.instagram.com/pwpwgbtn/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Globe size={18} />
                </a>

                <a
                  href="https://www.facebook.com/evelyn.gubaton.415446/"
                  target="_blank"
                  rel="noreferrer"
                >
                <MessageCircle size={18} />
                </a>
              </motion.div>
            </motion.div>

            <motion.div
              className="hero-visual"
              initial="hidden"
              animate="visible"
              variants={fadeRight}
              transition={{ duration: 0.9, delay: 0.2 }}
            >
              <div className="hero-glow"></div>

              <TiltCard
                className="portrait-frame"
                spotlight={false}
                max={10}
                animate={{ y: [0, -12, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <div className="portrait-inner">
                  <img
                    src="/images/angas.png"
                    alt="Evelyn Gubaton portrait"
                    className="hero-portrait"
                  />
                </div>
              </TiltCard>

              <motion.div
                className="floating-card floating-card-top"
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <Code2 size={20} />
                <span>Creative Developer</span>
              </motion.div>

              <motion.div
                className="floating-card floating-card-bottom"
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <GraduationCap size={21} />
                <span>Future IT Professional</span>
              </motion.div>

              <div className="decor-circle circle-one"></div>
              <div className="decor-circle circle-two"></div>
            </motion.div>
          </div>

          <div className="scroll-indicator">
            <span></span>
            Scroll to explore
          </div>
        </section>

        {/* ABOUT */}
        <section className="section" id="about">
          <div className="container">
            <motion.div
              className="section-heading"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ duration: 0.6 }}
            >
              <p className="section-label">Get to know me</p>
              <h2 className="section-title">
                About <span className="gradient-text">Me</span>
              </h2>
              <p className="section-description">
                A little introduction about my background, interests, and
                creative journey.
              </p>
            </motion.div>

            <div className="about-grid">
              <motion.div
                className="panel about-panel"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeLeft}
                transition={{ duration: 0.6 }}
              >
                <div className="panel-icon">
                  <UserRound size={25} />
                </div>

                <h3>Who I Am</h3>

                <p>
                  Hi! I'm Evelyn Gubaton, an Information Technology student
                  with a passion for creativity, visual design, and frontend
                  development. I enjoy turning ideas into meaningful digital
                  experiences by combining thoughtful design with functional
                  and user-friendly interfaces.
                </p>

                <p>
                  I am particularly interested in UI/UX design, where I love
                  experimenting with layouts, color palettes, typography, and
                  creative concepts to develop visually appealing and
                  intuitive designs. I also enjoy bringing these designs to
                  life through frontend development.
                </p>

                <p>
                  I am familiar with tools and technologies such as Figma,
                  HTML, CSS, JavaScript, React, and Tailwind CSS. Through my
                  projects and continuous learning, I explore new ideas and
                  strengthen my technical and creative abilities.
                </p>

                <p>
                  I believe that great digital experiences should be visually
                  engaging, easy to navigate, and thoughtfully designed with
                  users in mind.
                </p>
              </motion.div>

              {/* PERSONAL INFORMATION - NO PHOTO */}
              <motion.div
                className="panel about-details personal-info-card"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeRight}
                transition={{ duration: 0.7 }}
              >
                <div className="personal-card-top">
                 <div className="personal-info-logo">
                  <img src="/images/logo.png" alt="Evelyn Gubaton Logo" />
                </div>
                  <div>
                    <p className="photo-kicker">PERSONAL PROFILE</p>
                    <h3>Evelyn Gubaton</h3>
                    <p className="personal-role">BS Information Technology Student</p>
                  </div>
                </div>

                <div className="personal-info-divider"></div>

                <div className="info-list">
                  <div className="info-item">
                    <UserRound size={19} />
                    <span>Evelyn Gubaton</span>
                  </div>

                  <div className="info-item">
                    <GraduationCap size={19} />
                    <span>4th Year BS Information Technology</span>
                  </div>

                  <div className="info-item">
                    <MapPin size={19} />
                    <span>La Consolacion College Bacolod</span>
                  </div>

                  <div className="info-item">
                    <Mail size={19} />
                    <a href="mailto:gubatonpawpaw@gmail.com">gubatonpawpaw@gmail.com</a>
                  </div>

                  <div className="info-item">
                    <Phone size={19} />
                    <a href="tel:09954837293">09954837293</a>
                  </div>
                </div>

                <div className="about-highlight">
                  <span className="highlight-dot"></span>
                  Open to learning and professional opportunities
                </div>

                <div className="personal-card-decoration decoration-ring"></div>
                <div className="personal-card-decoration decoration-dot"></div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section section-alt" id="skills">
          <div className="container">
            <motion.div
              className="section-heading"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <p className="section-label">What I am learning</p>
              <h2 className="section-title">
                Technical <span className="gradient-text">Skills</span>
              </h2>
              <p className="section-description">
                Technologies and areas of knowledge I have explored through
                academic activities and projects.
              </p>
            </motion.div>

            <div className="skills-grid">
              {skills.map((skill, index) => {
                const Icon = skill.icon

                return (
                  <TiltCard
                    className="skill-card"
                    key={skill.title}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.08,
                    }}
                  >
                    <div className="skill-icon">
                      <Icon size={28} />
                    </div>

                    <h3>{skill.title}</h3>
                    <p>{skill.description}</p>

                    <div className="tags">
                      {skill.technologies.map((technology) => (
                        <span className="tag" key={technology}>
                          {technology}
                        </span>
                      ))}
                    </div>
                  </TiltCard>
                )
              })}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section" id="projects">
          <div className="container">
            <motion.div
              className="section-heading"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <p className="section-label">Academic and design work</p>
              <h2 className="section-title">
                Featured <span className="gradient-text">Projects</span>
              </h2>
              <p className="section-description">
                A selection of academic projects, interface designs, and
                prototypes I have worked on.
              </p>
            </motion.div>

            <div className="projects-grid">
              {projects.map((project, index) => (
                <TiltCard
                  as="article"
                  className="project-card"
                  key={project.number}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.06,
                  }}
                >
                  <motion.div
                    className="project-image-wrapper"
                    variants={imageReveal}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="project-image"
                      loading="lazy"
                    />

                    <span className="project-image-label">
                      {project.type}
                    </span>
                  </motion.div>

                  <div className="project-card-content">
                    <div className="project-number">
                      PROJECT {project.number}
                    </div>

                    <h3>{project.title}</h3>
                    <p>{project.description}</p>

                    <div className="tags">
                      {project.technologies.map((technology) => (
                        <span className="tag" key={technology}>
                          {technology}
                        </span>
                      ))}
                    </div>

                    {project.link && (
                      <div className="project-actions">
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link"
                        >
                          {project.linkLabel}
                          <ArrowUpRight size={16} />
                        </a>
                      </div>
                    )}
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section className="section" id="education">
          <div className="container">
            <motion.div
              className="section-heading"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <p className="section-label">My academic background</p>
              <h2 className="section-title">
                Education <span className="gradient-text">Journey</span>
              </h2>
              <p className="section-description">
                My educational background and academic journey.
              </p>
            </motion.div>

            <div className="education-timeline" ref={timelineRef}>
              <motion.div
                className="timeline-fill"
                style={{ scaleY: timelineScale }}
                aria-hidden="true"
              />
              {education.map((item, index) => (
                <motion.div
                  className="education-item"
                  key={item.school}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                >
                  <div className="timeline-marker">
                    <GraduationCap size={19} />
                  </div>

                  <div className="education-card">
                    <div className="education-top">
                      <span className="education-level">{item.level}</span>

                      <span className="education-year">
                        <CalendarDays size={14} />
                        {item.year}
                      </span>
                    </div>

                    <h3>{item.school}</h3>

                    {item.course && (
                      <p className="education-course">{item.course}</p>
                    )}

                    <p className="education-location">
                      <MapPin size={15} />
                      {item.location}
                    </p>

                    {item.status && (
                      <span className="education-status">{item.status}</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="section" id="contact">
          <div className="container">
            <motion.div
              className="contact-panel"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ duration: 0.7 }}
            >
              <div className="contact-decoration">
                <Mail size={30} />
              </div>

              <p className="section-label">Let's connect</p>

              <h2>
                Let's Build Something
                <br />
                <span className="gradient-text">Meaningful.</span>
              </h2>

              <p>
                I welcome opportunities to learn, collaborate, and gain
                professional experience. Feel free to connect with me through
                my contact details and social media profiles.
              </p>

              <div className="contact-links">
                <Magnetic>
                  <a
                    className="primary-button"
                    href="mailto:gubatonpawpaw@gmail.com"
                  >
                    <Mail size={18} />
                    Send Me an Email
                  </a>
                </Magnetic>

                <Magnetic>
                  <a
                    className="secondary-button"
                    href="https://github.com/evelyn-hue"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Code2 size={18} />
                    GitHub
                    <ArrowUpRight size={15} />
                  </a>
                </Magnetic>

                <Magnetic>
                  <a
                    className="secondary-button"
                    href="https://www.instagram.com/pwpwgbtn/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Globe size={18} />
                    Instagram
                    <ArrowUpRight size={15} />
                  </a>
                </Magnetic>

                <Magnetic>
                  <a
                    className="secondary-button"
                    href="https://www.facebook.com/evelyn.gubaton.415446/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle size={18} />
                    Facebook
                    <ArrowUpRight size={15} />
                  </a>
                </Magnetic>

                <Magnetic>
                  <a
                    className="secondary-button"
                    href="https://wa.me/639954837293"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle size={18} />
                    WhatsApp
                    <ArrowUpRight size={15} />
                  </a>
                </Magnetic>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-content">
          <img
            src="/images/logo.png"
            alt="Evelyn Gubaton Logo"
            className="site-logo"
          />

          <p>
            © {new Date().getFullYear()} Evelyn Gubaton. All rights reserved.
          </p>

          <a href="#home" className="back-to-top">
            Back to top <ArrowUpRight size={15} />
          </a>
        </div>
      </footer>
    </MotionConfig>
  )
}

export default App