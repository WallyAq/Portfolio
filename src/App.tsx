import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { motion, MotionConfig, useReducedMotion } from 'motion/react'
import { X, Download, Plus } from 'lucide-react'
import { profile } from './data/profile'
import { projects, projectCategories } from './data/projects'
import type { Project } from './data/projects'
import { courses } from './data/courses'
import { isEmail, isExternalUrl, isFileUrl } from './lib/links'
import WireframeScene from './components/WireframeScene'
import DrawnShape from './components/DrawnShape'
import ContactForm from './components/ContactForm'

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion()
  return <motion.div className={className} initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: reduced ? 0 : 0.35, delay: reduced ? 0 : delay }}>{children}</motion.div>
}

function External({ href, children, className = '' }: { href?: string; children: ReactNode; className?: string }) {
  return isExternalUrl(href) ? <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}<span className="sr-only"> (abre em nova aba)</span></a> : null
}

function ProjectCard({ project, openCase }: { project: Project; openCase: (project: Project) => void }) {
  const hasCase = project.caseStudy && Object.values(project.caseStudy).every(value => value.trim() && !value.includes('['))
  return <Reveal className={`project-card ${project.featured ? 'featured-project' : ''}`}>
    <div className={`project-image image-${project.id}`}>
      <img src={project.image} alt={project.imageAlt} width="1440" height="900" loading="lazy" decoding="async" />
      {project.placeholder && <span className="preview-label">Prévia ilustrativa</span>}
    </div>
    <div className="project-content">
      <div className="project-summary"><div className="project-eyebrow">{project.category}{project.featured && <span>Projeto em destaque</span>}</div><h3>{project.name}</h3><p>{project.description}</p></div>
      <div className="project-details"><div className="tags">{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div><details className="contribution"><summary>Minha contribuição</summary><p>{project.contribution}</p></details></div>
      <div className="project-links">
        <External href={project.demo}>Ver demonstração</External>
        <External href={project.github}>GitHub</External>
        {hasCase && <button onClick={() => openCase(project)}><Plus size={16} /> Estudo de caso</button>}
      </div>
    </div>
  </Reveal>
}

function Interlude({ variant = 'design' }: { variant?: 'design' | 'about' }) {
  const speed = variant === 'design' ? 1.25 : 0.75
  return <div className={`interlude interlude-${variant}`}>
    <DrawnShape className="interlude-triangle" viewBox="0 0 600 450" speed={speed} paths={[
      { d: 'M70 435 295 47 480 365', className: 'triangle-outline' },
      { d: 'M115 435h295', className: 'triangle-base', duration: 0.65, delay: 1.8, ease: 'easeOut' },
      { d: 'M105 130 140 70 175 130', className: 'triangle-detail', duration: 0.7, delay: 0.2 },
      { d: 'M105 130h70', className: 'triangle-detail', duration: 0.3, delay: 0.9, ease: 'easeOut' },
    ]} />
    <p>{variant === 'design' ? <>Do design<br />à interação.</> : <>Por trás<br />da interface.</>}</p>
    <DrawnShape className="interlude-orbit" viewBox="0 0 100 100" speed={speed} paths={[
      { d: 'M0 100V0H100V100Z', duration: 1.2, vectorEffect: 'non-scaling-stroke' },
      { d: 'M10 110V10H110V110Z', duration: 1.2, delay: 0.3, vectorEffect: 'non-scaling-stroke' },
    ]} />
  </div>
}

function CaseStudy({ project, close }: { project: Project | null; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const el = dialog.current
    if (project && el && !el.open) el.showModal()
    else if (!project && el?.open) el.close()
  }, [project])
  return <dialog ref={dialog} className="case-dialog" onClose={close} onKeyDown={event => {
    if (event.key !== 'Tab') return
    const elements = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),[tabindex="0"]'))
    const first = elements[0]
    const last = elements[elements.length - 1]
    if (first && (event.shiftKey ? document.activeElement === first : document.activeElement === last)) {
      event.preventDefault()
      ;(event.shiftKey ? last : first).focus()
    }
  }} onClick={event => { if (event.target === event.currentTarget) close() }} aria-labelledby="case-title">
    {project && <><button className="dialog-close icon-button" onClick={close} aria-label="Fechar estudo de caso" autoFocus><X /></button><span className="eyebrow">POR TRÁS DO PROJETO</span><h2 id="case-title">{project.name}</h2>{project.caseStudy && (['problem', 'decisions', 'result'] as const).map((key, index) => <div key={key}><h3>{['O problema', 'Decisões de implementação', 'O resultado'][index]}</h3><p>{project.caseStudy![key]}</p></div>)}</>}
  </dialog>
}

function App() {
  const [filter, setFilter] = useState('Todos')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const reduced = useReducedMotion()

  function navigate(id: string) { requestAnimationFrame(() => document.getElementById(id)?.focus({ preventScroll: true })) }
  const visibleProjects = projects.filter(project => filter === 'Todos' || project.category === filter)

  return <MotionConfig reducedMotion="user">
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <header className="site-header"><div className="container header-inner">
      <a href="#inicio" className="wordmark" onClick={() => navigate('inicio')} aria-label="Wallison Aquino, início">
        <svg viewBox="0 0 80 48" aria-hidden="true">
          <defs><linearGradient id="wordmark-slash-gradient" x1="7" y1="8" x2="20" y2="40" gradientUnits="userSpaceOnUse"><stop stopColor="#E8B369" /><stop offset="0.5" stopColor="#E054AC" /><stop offset="1" stopColor="#50B8AC" /></linearGradient></defs>
          <path className="wordmark-slash" d="M7 8 20 40" pathLength="1" />
          <path className="wordmark-letter" d="m29 9 9 30 11-21 11 21 11-30" />
        </svg>
      </a>
    </div></header>

    <main id="conteudo">
      <section id="inicio" className="hero" tabIndex={-1} aria-labelledby="hero-title">
        <WireframeScene />
        <div className="container hero-inner">
          <div className="hero-copy"><motion.div initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.35 }}><h1 id="hero-title">Wallison Aquino<span>.FrontEndDev()</span></h1><p className="hero-role">Desenvolvedor Front-end.</p><p className="hero-description">{profile.introduction}</p></motion.div></div>
        </div>
      </section>

      <Interlude />

      <section id="projetos" className="section projects-section" tabIndex={-1} aria-labelledby="projects-title"><div className="container">
        <Reveal className="section-heading"><h2 id="projects-title"><span aria-hidden="true">&lt;</span>projetos<span aria-hidden="true">&gt;</span></h2></Reveal>
        <div className="project-toolbar"><div className="filters" role="group" aria-label="Filtrar projetos por categoria">{projectCategories.map(category => <button key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}</div><span className="project-count" role="status">{visibleProjects.length} {visibleProjects.length === 1 ? 'projeto' : 'projetos'}</span></div>
        <div className="projects-grid">{visibleProjects.map(project => <ProjectCard key={project.id} project={project} openCase={setSelectedProject} />)}</div>
        <p className="section-end" aria-hidden="true">&lt;/projetos&gt;</p>
      </div></section>

      <Interlude variant="about" />

      <section id="sobre" className="section about-section" tabIndex={-1} aria-labelledby="about-title"><div className="container about-grid">
        <Reveal className="about-heading"><h2 id="about-title"><span aria-hidden="true">&lt;</span>sobre<span aria-hidden="true">&gt;</span><span className="sr-only"> mim</span></h2></Reveal>
        <Reveal className="about-content">
          <div className="about-text"><p className="about-lead">{profile.about}</p><p className="journey-copy">{profile.journey}</p><p className="goal"><span>Foco de atuação</span>{profile.goal}</p>{isFileUrl(profile.resume) && <a className="button button-outline resume-button" href={profile.resume} download><Download size={17} /> Baixar currículo</a>}</div>
          <aside className="skills-block" aria-labelledby="skills-title">
            <div className="skills-header"><span className="skills-eyebrow">Minha stack</span><h3 id="skills-title">Tecnologias em foco<span aria-hidden="true">.</span></h3></div>
            {profile.technologyGroups.map(group => <div className="skill-group" key={group.name}>
              <h4>{group.name}</h4><ul className="skills">{group.items.map(tech => <li key={tech}>{tech}</li>)}</ul>
            </div>)}
          </aside>
        </Reveal>
        <p className="section-end" aria-hidden="true">&lt;/sobre&gt;</p>
      </div></section>

      {courses.length > 0 && <section id="cursos" className="section courses-section" tabIndex={-1} aria-labelledby="courses-title"><div className="container"><Reveal className="section-heading"><h2 id="courses-title"><span aria-hidden="true">&lt;</span>cursos<span aria-hidden="true">&gt;</span><span className="sr-only"> e certificações</span></h2></Reveal><div className="courses-grid">{courses.map((course, index) => <Reveal key={course.id} className="course-card" delay={index * 0.05}><div className="course-title"><h3>{course.name}</h3><p>{course.institution}</p></div><div className="course-meta">{course.date && <span>{course.date}</span>}{course.hours && <span>{course.hours} horas</span>}</div><span className={`status ${course.status === 'Concluído' ? 'completed' : ''}`}>{course.status}</span><External href={course.certificate} className="certificate-link">Ver certificado</External></Reveal>)}</div><p className="section-end" aria-hidden="true">&lt;/cursos&gt;</p></div></section>}

      <section id="contato" className="section contact-section" tabIndex={-1} aria-labelledby="contact-title"><div className="container contact-grid">
        <Reveal className="contact-intro"><p className="section-label">&lt;contato&gt;</p><div className="contact-title-row"><h2 id="contact-title">Vamos<br />conversar?</h2><img className="contact-sticker" src={`${import.meta.env.BASE_URL}images/sticker-ok.webp`} alt="" aria-hidden="true" width="512" height="512" loading="lazy" decoding="async" draggable={false} /></div><p>Tem um projeto em mente ou uma oportunidade?<br />Escreva sua mensagem e vamos conversar.</p><div className="contact-links">{isEmail(profile.email) && <div className="contact-item"><span>E-mail</span><a href={`mailto:${profile.email}`}>{profile.email}</a></div>}{isExternalUrl(profile.github) && <div className="contact-item"><span>GitHub</span><External href={profile.github}>Conheça meu código</External></div>}{isExternalUrl(profile.linkedin) && <div className="contact-item"><span>LinkedIn</span><External href={profile.linkedin}>Vamos nos conectar</External></div>}</div></Reveal>
        {isEmail(profile.email) && <Reveal className="contact-form-panel"><ContactForm recipient={profile.email} /></Reveal>}
      </div></section>
    </main>
    <footer className="site-footer"><div className="container footer-inner"><p>© {new Date().getFullYear()} Wallison Aquino</p></div></footer>
    <CaseStudy project={selectedProject} close={() => setSelectedProject(null)} />
  </MotionConfig>
}

export default App
