import { motion } from 'motion/react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router'

import { bySlug, projects } from '../../data/site'
import { cx } from '../lib/cx'
import { Lines, Parallax, Reveal } from '../components/motion'

const ease = [0.22, 1, 0.36, 1] as const

export function Work() {
  const { slug } = useParams()
  const project = slug ? bySlug(slug) : undefined
  if (!project) return <Navigate to="/" replace />
  const index = projects.findIndex((p) => p.slug === project.slug)
  const next = projects[(index + 1) % projects.length]
  const rest = project.gallery.filter((src) => src !== project.cover)

  return (
    <article className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8 sm:pt-36">
      <Link to="/#work" className="inline-flex h-9 items-center gap-1.5 text-[14px] text-muted transition-colors hover:text-fg">
        <ArrowLeft className="size-4" />
        All work
      </Link>

      <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <Lines as="h1" className="font-display text-[clamp(44px,9vw,130px)]" lines={[project.title]} />
        <Reveal delay={0.2} className="max-w-md text-pretty text-[17px] leading-relaxed text-muted lg:pb-4">
          {project.summary}
        </Reveal>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.2, ease }}
        className={cx('mt-12 overflow-hidden rounded-[32px]', project.fit === 'contain' && 'mx-auto w-full max-w-[520px]')}
        style={{ background: project.tint }}
      >
        <Parallax
          src={project.cover}
          alt={project.title}
          className={project.fit === 'contain' ? 'aspect-[4/5]' : 'aspect-[16/10] sm:aspect-[16/9]'}
          strength={2}
          fit={project.fit}
          blur={project.blur}
        />
      </motion.div>

      {project.blur && (
        <p className="mt-4 text-[13.5px] text-muted">Screens blurred on purpose. The public app details are below.</p>
      )}

      <div className="mt-16 grid gap-12 lg:grid-cols-[320px_1fr] lg:gap-24">
        <Reveal>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 text-[14px] lg:grid-cols-1">
            {[
              ['Client', project.client],
              ['Year', project.year ?? 'Not recorded'],
              ['Role', project.role.join(', ')],
              ['Delivered', project.deliverables.join(', ')],
            ].map(([label, value]) => (
              <div key={label} className="border-t border-line pt-3">
                <dt className="text-muted">{label}</dt>
                <dd className="mt-1 text-fg">{value}</dd>
              </div>
            ))}
            <div className="border-t border-line pt-3">
              <dt className="text-muted">In the folder</dt>
              <dd className="mt-1 text-fg">{project.gallery.length} {project.gallery.length === 1 ? 'image' : 'images'}</dd>
            </div>
            {project.link && (
              <div className="border-t border-line pt-3">
                <a href={project.link} target="_blank" rel="noreferrer" className="link-draw inline-flex items-center gap-1 font-medium">
                  Visit
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            )}
          </dl>
        </Reveal>
        <div className="max-w-2xl">
          {project.body.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p className={`text-pretty leading-relaxed text-fg/90 ${i === 0 ? 'font-display text-[26px] leading-[1.25] sm:text-[32px]' : 'mt-6 text-[17px] text-muted'}`}>{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </div>

      {rest.length > 0 && (
        <section className="mt-20 border-t border-line pt-10">
          <div className="flex items-baseline justify-between gap-6">
            <h2 className="font-display text-[32px] sm:text-[44px]">Everything in the folder</h2>
            <p className="shrink-0 text-[13.5px] text-muted">{project.gallery.length} images, uncropped</p>
          </div>
          <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
            {rest.map((src) => (
              <img
                key={src}
                src={src}
                alt=""
                loading="lazy"
                decoding="async"
                className={cx(
                  'mb-4 w-full break-inside-avoid rounded-[16px] border border-line bg-surface-2/40',
                  project.blur && 'blur-[12px]',
                )}
              />
            ))}
          </div>
        </section>
      )}

      <Link to={`/work/${next.slug}`} className="group mt-28 block border-t border-line pt-10">
        <p className="text-[14px] text-muted">Next project</p>
        <div className="mt-3 flex items-end justify-between gap-6">
          <h2 className="font-display text-[clamp(40px,7vw,110px)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3">{next.title}</h2>
          <span className="image-frame hidden aspect-[4/3] w-[260px] shrink-0 rounded-[20px] sm:block" style={{ background: next.tint }}>
            <img
              src={next.cover}
              alt=""
              loading="lazy"
              className={next.fit === 'contain' ? 'size-full object-contain p-3' : 'size-full object-cover transition-transform duration-700 group-hover:scale-105'}
            />
          </span>
        </div>
      </Link>
    </article>
  )
}
