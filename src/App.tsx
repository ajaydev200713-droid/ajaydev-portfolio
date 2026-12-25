import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

const email = 'ajaydev2007.13@gmail.com'
const githubUser = 'ajaydev200713-droid'
const github = `https://github.com/${githubUser}`
const linkedin = 'https://linkedin.com/in/ajaydev13'
const leetcode = 'https://leetcode.com/u/ajaydev638/'
const navigation = ['Home', 'About', 'Skills', 'Projects', 'Education', 'Contact']

const icons = {
  arrow: 'b2aab4865a6b7a45', download: '04466224dc6590ec',
  githubHero: '334493f78abc5bde', linkedinHero: '8bfd6b2bc34efed0',
  repository: 'eb6b954b05247a8b', demo: '5e2c7f7810415683',
  githubProfile: '1d3fcc3207b1618f', leetcodeProfile: 'd0d9f09d7bb37391',
  linkedinProfile: 'c58e3305abb39d13', send: '5d0ee7d17b7ad70c',
  githubFooter: 'aee7905ac0aa14b6', linkedinFooter: '732c96e0161a7856',
  downloadHeader: '82fa1cfb9bffd494',
}

const highlights = [
  ['school', 'EDUCATION', 'B.Tech Information Technology'],
  ['terminal', 'FOCUS', 'Software Development & Machine Learning'],
  ['neurology', 'CURRENTLY LEARNING', 'Backend Development & AI/ML'],
]

const skills = [
  { icon: 'code', title: 'Programming Languages', tags: ['C++', 'Java', 'JavaScript', 'TypeScript', 'SQL'] },
  { icon: 'web', title: 'Frontend Development', tags: ['HTML5', 'CSS3', 'JavaScript', 'Next.js', 'Tailwind CSS'] },
  { icon: 'dns', title: 'Backend Development', tags: ['Java', 'Spring Boot'] },
  { icon: 'database', title: 'Database & Technologies', tags: ['MySQL', 'Neo4j', 'Machine Learning', 'Data Structures & Algorithms'], wide: true },
  { icon: 'build', title: 'Tools', tags: ['Git', 'GitHub', 'VS Code', 'npm'] },
]

const projects = [
  {
    category: 'FinTech | Machine Learning | Fraud Detection',
    title: 'MuleGuard AI',
    description: 'An AI-powered money mule account detection and prevention system designed to identify suspicious financial activities using machine learning, network graph analysis, anomaly detection, and explainable AI.',
    tags: ['Java', 'Spring Boot', 'Machine Learning', 'Neo4j', 'Network Analysis', 'Explainable AI'],
  },
  {
    category: 'Full-Stack Development | AI',
    title: 'Cooperative Workforce Management Platform',
    repository: 'https://github.com/Abilesh-27/Project-X',
    description: 'A digital platform connecting verified cooperative workers with households and institutions through intelligent service booking, worker verification, location-based matching, and AI-powered workforce demand forecasting.',
    tags: ['Web Development', 'Java', 'Spring Boot', 'Machine Learning', 'Database Systems'],
  },
  {
    category: 'Web Development',
    title: 'Text-to-Speech Application',
    repository: 'https://github.com/ajaydev200713-droid/TEXT-TO-VOICE',
    description: 'A browser-based text-to-speech application that converts written text into spoken audio with voice selection functionality.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Web Speech API'],
    demo: 'speech',
  },
  {
    category: 'Frontend Development',
    title: 'Personal Portfolio Website',
    description: 'A responsive personal portfolio website showcasing my technical skills, projects, education, and development journey.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
  },
]

const education = [
  ['Bachelor of Technology – Information Technology', '2025 – 2029', 'Sri Krishna College of Engineering and Technology, Coimbatore', 'CGPA: 9.29/10'],
  ['Higher Secondary Education – Class XII', '2024 – 2025', 'Velammal Bodhi Campus, Theni', 'Percentage: 90.4%'],
  ['Secondary Education – Class X', '2022 – 2023', 'Santiniketan Public School, Theni', 'Percentage: 90.8%'],
]

const profiles = [
  { title: 'GitHub', icon: 'githubProfile', href: github, description: 'Source code for full-stack applications, backend services, and machine learning experiments.' },
  { title: 'LeetCode', icon: 'leetcodeProfile', href: leetcode, description: 'Practicing Data Structures & Algorithms in Java and C++ for clean, optimal problem solving.' },
  { title: 'LinkedIn', icon: 'linkedinProfile', href: linkedin, description: 'Academic milestones, technical certifications, and software engineering connections.' },
] as const

const contactLinks = [
  { title: 'Email', icon: 'mail', text: email, href: `mailto:${email}` },
  { title: 'LinkedIn', icon: 'person', text: 'linkedin.com/in/ajaydev13', href: linkedin },
  { title: 'GitHub', icon: 'code', text: `github.com/${githubUser}`, href: github },
]

const shell = 'mx-auto w-full max-w-6xl px-4 min-[420px]:px-5 sm:px-6 max-[1279px]:lg:w-[90%]'
const sectionOffset = 'scroll-mt-[136px] min-[480px]:scroll-mt-24 lg:scroll-mt-16'
const sectionMotion = 'motion-safe:data-[arrived]:animate-section-arrive'
const card = 'rounded-xl border border-line bg-panel'
const paddedCard = `${card} p-5 sm:p-[25px]`
const responsiveCard = 'transition-[border-color,translate] hover:border-accent/60 motion-safe:hover:-translate-y-0.5'
const heading = 'font-semibold font-semi text-[30px] leading-9 tracking-[-.7px] text-ink sm:text-[36px] sm:leading-[44px]'
const copy = 'font-regular text-[15px] leading-6 text-muted'
const caption = 'font-medium font-mid text-xs leading-4 tracking-[.3px]'
const subheading = 'font-semi text-base leading-6 font-semibold text-ink'
const button = 'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg font-mid font-medium transition-colors'
const primary = `${button} bg-action text-white hover:bg-blue-700`
const secondary = `${button} border border-line bg-panel hover:bg-chip`
const field = 'w-full min-h-11 rounded-lg border border-line bg-field px-[15px] py-[11px] font-regular text-[15px] leading-5 text-ink placeholder:text-muted focus:border-accent'

function Icon({ name }: { name: keyof typeof icons }) {
  const [failed, setFailed] = useState(false)
  const size = name.endsWith('Profile') ? 24 : name.endsWith('Hero') ? 20 : 16
  if (failed) return <span aria-hidden="true" className="inline-grid shrink-0 place-items-center text-muted" style={{ width: size, height: size }}>·</span>
  return <img src={`/assets/${icons[name]}.svg`} alt="" width={size} height={size} className="block shrink-0" onError={() => setFailed(true)} />
}

function Symbol({ name, className = '' }: { name: string; className?: string }) {
  return <span aria-hidden="true" className={`inline-block w-5 shrink-0 select-none overflow-hidden text-center font-symbol text-[20px] leading-5 font-semibold tracking-[-.2px] [font-feature-settings:'liga'] ${className}`}>{name}</span>
}

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`${shell} ${sectionOffset} ${sectionMotion} border-t border-line py-14 sm:py-20`}>
      <h2 id={`${id}-title`} className={heading}>{title}</h2>
      {intro && <p className={`${copy} mt-2 max-w-[615px]`}>{intro}</p>}
      {children}
    </section>
  )
}

function Resume({ header = false }: { header?: boolean }) {
  return (
    <a href={`${import.meta.env.BASE_URL}AJAYDEV_Resume.pdf`} download className={header ? `${primary} px-2.5 text-[13px] leading-[18px] tracking-[.1px] sm:px-4` : `${secondary} px-5 text-sm leading-5`}>
      <Icon name={header ? 'downloadHeader' : 'download'} /> Download Resume
    </a>
  )
}

function SocialLinks({ footer = false }: { footer?: boolean }) {
  return (
    <div className={`flex ${footer ? 'gap-2' : 'gap-3'}`}>
      <a aria-label="GitHub profile" href={github} target="_blank" rel="noreferrer" className={`${secondary} size-11`}>
        <Icon name={footer ? 'githubFooter' : 'githubHero'} />
      </a>
      <a aria-label="LinkedIn profile" href={linkedin} target="_blank" rel="noreferrer" className={`${secondary} size-11`}>
        <Icon name={footer ? 'linkedinFooter' : 'linkedinHero'} />
      </a>
      <a aria-label="LeetCode profile" href={leetcode} target="_blank" rel="noreferrer" className={`${secondary} size-11`}>
        <Icon name="leetcodeProfile" />
      </a>
    </div>
  )
}

function Tags({ tags, skill = false }: { tags: string[]; skill?: boolean }) {
  return <ul className="flex flex-wrap gap-2">{tags.map(tag => (
    <li key={tag} className={`${caption} rounded-md border border-line bg-chip ${skill ? 'px-3 py-1.5 text-ink' : 'px-2.5 py-1 text-muted'}`}>{tag}</li>
  ))}</ul>
}

function Contact() {
  const [status, setStatus] = useState('')
  const [completed, setCompleted] = useState(0)
  const fields = ['name', 'email', 'subject', 'message']

  function updateProgress(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget
    const data = new FormData(form)
    setCompleted(fields.filter(name => {
      const control = form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement | null
      return String(data.get(name) ?? '').trim() && control?.validity.valid
    }).length)
    setStatus('')
  }

  function compose(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    if (fields.some(name => !String(data.get(name) ?? '').trim())) {
      setStatus('Please complete every field before opening your email draft.')
      return
    }
    const body = `${data.get('message')}\n\nFrom ${data.get('name')} (${data.get('email')})`
    setStatus(`Your message is ready in your email draft if an email app is configured. Nothing was sent from this site. You can also email ${email} directly.`)
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(String(data.get('subject')))}&body=${encodeURIComponent(body)}`
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className={`${shell} ${sectionOffset} ${sectionMotion} border-t border-line py-14 sm:py-20`}>
      <div className="grid items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="contact-title" className={heading}>{"Let's Connect"}</h2>
          <p className={`${copy} mt-4`}>{"I'm always interested in connecting with developers, exploring new opportunities, collaborating on projects, and learning from the tech community."}</p>
          <ul className="mt-6 grid gap-2">
            {contactLinks.map(link => (
              <li key={link.title}>
                <a className={`${card} ${responsiveCard} flex items-center gap-3 p-[15px] hover:bg-chip`} href={link.href} target={link.title === 'Email' ? undefined : '_blank'} rel="noreferrer">
                  <Symbol name={link.icon} className="text-accent" />
                  <span className="min-w-0">
                    <span className={`${caption} block text-muted`}>{link.title}</span>
                    <span className="block font-regular text-[15px] leading-6 wrap-anywhere">{link.text}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <form onSubmit={compose} onInput={updateProgress} className={`${card} grid min-w-0 gap-4 p-5 transition-colors focus-within:border-accent/60 sm:p-[32px] lg:col-span-7`}>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField title="Name" name="name" placeholder="Your name" autoComplete="name" />
            <FormField title="Email" name="email" placeholder="you@domain.com" type="email" autoComplete="email" />
          </div>
          <FormField title="Subject" name="subject" placeholder="Project collaboration or opportunity" />
          <label className="grid gap-2 font-mid text-[13px] leading-[18px] font-medium tracking-[.1px]">
            Message
            <textarea className={`${field} min-h-[118px] resize-y leading-6`} name="message" placeholder="Write your message here..." required />
          </label>
          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <button type="submit" className={`${primary} px-6 text-sm leading-5`}>Open Email Draft <Icon name="send" /></button>
            <div className="min-w-28">
              <p className="mb-1.5 text-sm text-muted">{completed === fields.length ? 'Ready to draft' : `${completed} of ${fields.length} fields complete`}</p>
              <div aria-hidden="true" className="grid grid-cols-4 gap-1">
                {fields.map((name, index) => <span key={name} className={`h-1 rounded-full transition-colors ${index < completed ? 'bg-accent' : 'bg-line'}`} />)}
              </div>
            </div>
          </div>
          {status && <p role="status" className={copy}>{status}</p>}
        </form>
      </div>
    </section>
  )
}

function FormField({ title, name, placeholder, type = 'text', autoComplete }: { title: string; name: string; placeholder: string; type?: string; autoComplete?: string }) {
  return <label className="grid min-w-0 gap-2 font-mid text-[13px] leading-[18px] font-medium tracking-[.1px]">
    {title}
    <input className={field} name={name} type={type} placeholder={placeholder} autoComplete={autoComplete} required />
  </label>
}

function SpeechDemo({ modal }: { modal: React.RefObject<HTMLDialogElement | null> }) {
  const [text, setText] = useState('Hello! Welcome to the text-to-speech demo.')
  const [voice, setVoice] = useState('')
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  const [status, setStatus] = useState('')

  function speak() {
    if (!('speechSynthesis' in window)) {
      setStatus('Text-to-speech is not supported in this browser.')
      return
    }
    const available = window.speechSynthesis.getVoices()
    setVoices(available)
    const utterance = new SpeechSynthesisUtterance(text.trim())
    utterance.voice = available.find(item => item.voiceURI === voice) ?? null
    utterance.onend = () => setStatus('Playback complete.')
    utterance.onerror = () => setStatus('Playback stopped or unavailable.')
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utterance)
    setStatus('Playing audio…')
  }

  return (
    <dialog ref={modal} aria-labelledby="speech-title" className={`${paddedCard} fixed inset-0 m-auto max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] max-w-lg overflow-y-auto text-ink backdrop:bg-black/70`} onClose={() => {
      window.speechSynthesis?.cancel()
      setStatus('')
    }}>
      <div className="flex items-center justify-between gap-4">
        <h2 id="speech-title" className="font-semi text-xl font-semibold text-ink">Text-to-Speech Application</h2>
        <button autoFocus className={`${secondary} px-3 text-sm`} onClick={() => modal.current?.close()}>Close</button>
      </div>
      <label className="mt-4 grid gap-2 text-sm">Text to read
        <textarea className={`${field} min-h-24`} value={text} onChange={event => setText(event.target.value)} />
      </label>
      <label className="mt-4 grid gap-2 text-sm">Voice
        <select className={field} value={voice} onFocus={() => setVoices(window.speechSynthesis?.getVoices() ?? [])} onChange={event => setVoice(event.target.value)}>
          <option value="">Browser default</option>
          {voices.map(item => <option key={item.voiceURI} value={item.voiceURI}>{item.name} ({item.lang})</option>)}
        </select>
      </label>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button className={`${primary} px-4 text-sm disabled:cursor-not-allowed disabled:bg-chip`} disabled={!text.trim()} onClick={speak}>Play audio</button>
        <button className={`${secondary} px-4 text-sm`} onClick={() => { window.speechSynthesis?.cancel(); setStatus('Playback stopped.') }}>Stop</button>
      </div>
      <p role="status" className={`${copy} mt-3`}>{status}</p>
    </dialog>
  )
}

const backgroundTones: Record<string, readonly [number, number, string]> = {
  home: [76, 28, '#183960'],
  about: [24, 38, '#163e46'],
  skills: [74, 48, '#273a68'],
  projects: [62, 25, '#293458'],
  education: [25, 50, '#1c3d59'],
  contact: [72, 67, '#223658'],
}

function ReactiveBackground({ section }: { section: string }) {
  const glow = useRef<HTMLDivElement>(null)
  const [anchorX, anchorY, tone] = backgroundTones[section] ?? backgroundTones.home

  useEffect(() => {
    const element = glow.current
    if (!element) return

    const canFollow = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    let frame: number | null = null
    let x = 0
    let y = 0

    const hide = () => {
      if (frame !== null) window.cancelAnimationFrame(frame)
      frame = null
      element.style.opacity = '0'
    }

    const move = (event: PointerEvent) => {
      if (!canFollow.matches || event.pointerType === 'touch') {
        hide()
        return
      }
      x = event.clientX
      y = event.clientY
      if (frame !== null) return
      frame = window.requestAnimationFrame(() => {
        frame = null
        element.style.transform = `translate3d(${x}px, ${y}px, 0)`
        element.style.opacity = '1'
      })
    }

    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', hide)
    window.addEventListener('blur', hide)
    canFollow.addEventListener('change', hide)
    return () => {
      hide()
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', hide)
      window.removeEventListener('blur', hide)
      canFollow.removeEventListener('change', hide)
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(30,64,111,.28),transparent_58%)]" />
      <div
        className="absolute top-0 left-0 size-[min(80rem,140vmax)] -translate-x-1/2 -translate-y-1/2 opacity-55 [mask-image:radial-gradient(circle,#000,transparent_67%)] motion-safe:transition-[transform,background-color] motion-safe:duration-700 motion-safe:ease-out"
        style={{ transform: `translate3d(${anchorX}vw, ${anchorY}vh, 0)`, backgroundColor: tone }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(148,163,184,.18)_1px,transparent_1.2px)] bg-size-[28px_28px] [mask-image:radial-gradient(ellipse_at_center,#000,transparent_80%)]" />
      <div
        ref={glow}
        className="absolute top-0 left-0 hidden size-24 -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle,rgba(59,130,246,.20),transparent_68%)] opacity-0 transition-opacity duration-300 motion-safe:pointer-fine:block"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(125,211,252,.36)_1px,transparent_1.4px)] bg-size-[22px_22px] [mask-image:radial-gradient(circle,#000,transparent_61%)]" />
      </div>
    </div>
  )
}

export default function App() {
  const speech = useRef<HTMLDialogElement>(null)
  const header = useRef<HTMLElement>(null)
  const main = useRef<HTMLElement>(null)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const sections = navigation
      .map(label => document.getElementById(label.toLowerCase()))
      .filter((section): section is HTMLElement => section !== null)
    if (!sections.length) return

    let frame: number | null = null
    function updateActive() {
      frame = null
      const headerBottom = header.current?.getBoundingClientRect().bottom ?? 0
      const readingLine = headerBottom + Math.max(16, (window.innerHeight - headerBottom) * 0.25)
      let current = 'home'
      for (const section of sections) {
        if (section.getBoundingClientRect().top > readingLine) break
        current = section.id
      }
      const page = document.documentElement
      const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= page.scrollHeight - 2
      setActive(atBottom ? sections[sections.length - 1].id : current)
    }

    function scheduleUpdate() {
      if (frame === null) frame = window.requestAnimationFrame(updateActive)
    }

    scheduleUpdate()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    const observer = new ResizeObserver(scheduleUpdate)
    observer.observe(document.body)
    if (header.current) observer.observe(header.current)
    const arrivals = new IntersectionObserver(entries => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        target.setAttribute('data-arrived', '')
        arrivals.unobserve(target)
      }
    }, { rootMargin: '0px 0px -15% 0px' })
    main.current?.querySelectorAll('section').forEach(section => arrivals.observe(section))

    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      observer.disconnect()
      arrivals.disconnect()
      if (frame !== null) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="isolate min-h-screen bg-base text-ink">
      <ReactiveBackground section={active} />
      <header ref={header} className="sticky top-0 z-20 border-b border-line bg-base">
        <nav aria-label="Primary" className={`${shell} flex min-h-16 flex-wrap items-center justify-between gap-x-2 lg:flex-nowrap lg:gap-x-4`}>
          <a href="#home" className="inline-flex min-h-11 items-center font-semi text-xl leading-7 font-semibold tracking-[-.5px]">AJAYDEV</a>
          <ul className="order-last grid w-full grid-cols-3 text-center min-[480px]:grid-cols-6 lg:order-0 lg:flex lg:w-auto lg:gap-6">
            {navigation.map(label => {
              const id = label.toLowerCase()
              return <li key={id}><a href={`#${id}`} aria-current={active === id ? 'location' : undefined} className="inline-flex min-h-11 w-full items-center justify-center rounded-lg px-1.5 font-mid text-sm leading-5 font-medium text-muted decoration-accent decoration-2 underline-offset-4 transition-colors hover:bg-panel hover:text-ink aria-[current=location]:bg-chip aria-[current=location]:text-ink aria-[current=location]:underline lg:w-auto">{label}</a></li>
            })}
          </ul>
          <Resume header />
        </nav>
      </header>

      <main ref={main}>
        <section id="home" aria-labelledby="home-title" className={`${shell} ${sectionOffset} ${sectionMotion} py-12 sm:pb-20 sm:pt-[95px]`}>
          <div className="flex max-w-3xl flex-col items-start gap-4">
            <p className="font-mid text-sm leading-5 font-medium text-accent">{"Hello, I'm"}</p>
            <h1 id="home-title" className="font-strong text-[clamp(2.25rem,10vw,2.625rem)] leading-[1.14] font-bold tracking-[-1.2px] text-ink sm:text-[56px]">AJAYDEV&nbsp; V</h1>
            <p className="font-semi text-xl leading-7 font-semibold tracking-[-.2px]">Aspiring Software Developer | B.Tech Information Technology Student</p>
            <p className="max-w-[738px] font-regular text-lg leading-7 text-muted">{`"I'm passionate about building meaningful software solutions, exploring backend development, and applying machine learning to solve real-world problems."`}</p>
            <div className="flex w-full flex-wrap items-center gap-3 pt-2 min-[421px]:gap-4 max-[420px]:[&>a]:w-full">
              <a href="#projects" className={`${primary} px-5 text-sm leading-5`}>View My Projects <Icon name="arrow" /></a>
              <Resume />
              <SocialLinks />
            </div>
          </div>
        </section>

        <Section id="about" title="About Me">
          <div className={`${copy} mt-4 max-w-[656px] space-y-4`}>
            <p>I am a B.Tech Information Technology student at Sri Krishna College of Engineering and Technology, Coimbatore. I enjoy exploring software development, strengthening my problem-solving abilities, and building practical projects.</p>
            <p>Currently, I am developing my skills in Java, Spring Boot, modern web technologies, and Machine Learning. I am particularly interested in backend engineering, artificial intelligence, and fintech innovation.</p>
            <p>I believe in continuous learning, practical implementation, and creating technology that addresses real-world challenges.</p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {highlights.map(([icon, label, title]) => (
              <article key={label} className={`${paddedCard} ${responsiveCard} flex flex-col gap-2`}>
                <p className={`${caption} flex items-center gap-2 text-accent`}><Symbol name={icon} />{label}</p>
                <h3 className={subheading}>{title}</h3>
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Technical Skills" intro="Languages, frameworks, databases, and engineering tools I work with.">
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map(skill => <article key={skill.title} className={`${paddedCard} ${responsiveCard} flex flex-col gap-4 ${skill.wide ? 'lg:col-span-2' : ''}`}>
              <h3 className={`${subheading} flex items-center gap-2.5`}><Symbol name={skill.icon} className="text-accent" />{skill.title}</h3>
              <Tags tags={skill.tags} skill />
            </article>)}
          </div>
        </Section>

        <Section id="projects" title="Featured Projects" intro="Selected engineering work spanning fintech fraud detection, full-stack platforms, and web utilities.">
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {projects.map((project, index) => (
              <article key={project.title} className={`${paddedCard} flex min-w-0 flex-col gap-6 ${index < 2 ? 'lg:min-h-[365px]' : 'lg:min-h-[283px]'}`}>
                <div className="grid gap-4">
                  <div className="grid gap-1.5">
                    <p className={`${caption} text-accent`}>{project.category}</p>
                    <h3 className="font-semi text-xl leading-7 font-semibold text-ink">{project.title}</h3>
                  </div>
                  <p className={copy}>{project.description}</p>
                  <Tags tags={project.tags} />
                </div>
                <div className="mt-auto flex flex-wrap gap-3 border-t border-line pt-4">
                  <a href={project.repository ?? `https://github.com/search?q=${encodeURIComponent(`user:${githubUser} ${project.title}`)}&type=repositories`} aria-label={project.repository ? `View ${project.title} on GitHub` : `Search GitHub for ${project.title}`} target="_blank" rel="noreferrer" className={`${secondary} bg-chip px-3 text-[13px] leading-[18px] tracking-[.1px]`}><Icon name="repository" /> GitHub</a>
                  {project.demo === 'speech' && <button onClick={() => speech.current?.showModal()} className={`${primary} px-3 text-[13px] leading-[18px] tracking-[.1px]`}><Icon name="demo" /> Live Demo</button>}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="education" title="Education" intro="Academic background and engineering foundation.">
          <ol className="mt-8 flex max-w-3xl flex-col gap-6 border-l border-line pl-6">
            {education.map(([title, years, school, result], index) => (
              <li key={title} className={`${paddedCard} relative flex flex-col gap-2`}>
                <span aria-hidden="true" className={`absolute top-7 -left-[30px] size-2.5 rounded-full border-2 border-base ${index === 0 ? 'bg-accent' : 'bg-[#475569]'}`} />
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                  <h3 className={subheading}>{title}</h3>
                  <p className={`${caption} ${index === 0 ? 'text-accent' : 'text-muted'}`}>{years}</p>
                </div>
                <p className={copy}>{school}</p>
                <p className={`${caption} self-start rounded-md border border-line px-2.5 py-1 ${index === 0 ? 'bg-[#172b52] text-accent' : 'bg-chip text-muted'}`}>{result}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="coding" title="Coding & Development" intro="Explore my code repositories, algorithmic problem-solving, and professional network.">
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {profiles.map(profile => (
              <a key={profile.title} href={profile.href} aria-label={`Visit ${profile.title} profile`} target="_blank" rel="noreferrer" className={`${paddedCard} flex min-w-0 flex-col gap-4 transition-colors hover:border-accent`}>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="flex items-center gap-3 font-semi text-xl leading-7 font-semibold text-ink"><Icon name={profile.icon} />{profile.title}</h3>
                  <Symbol name="arrow_outward" className="text-muted" />
                </div>
                <p className={copy}>{profile.description}</p>
                <p className="mt-auto font-mid text-[13px] leading-[18px] font-medium tracking-[.1px] text-accent">Visit Profile</p>
              </a>
            ))}
          </div>
        </Section>

        <Contact />
      </main>

      <footer className="border-t border-line">
        <div className={`${shell} flex flex-col justify-between gap-5 py-8 sm:flex-row sm:items-center`}>
          <div className="grid gap-1">
            <p className={subheading}>AJAYDEV&nbsp; V</p>
            <p className={copy}>Building, Learning, and Innovating.</p>
          </div>
          <div className="grid gap-2 sm:justify-items-end">
            <SocialLinks footer />
            <p className={`${caption} text-muted`}>© {new Date().getFullYear()} AJAYDEV V&nbsp;&nbsp;All rights reserved.</p>
          </div>
        </div>
      </footer>
      <SpeechDemo modal={speech} />
    </div>
  )
}
