const content = {
  eyebrow: 'Untuk hari yang istimewa',
  title: 'Selamat Ulang Tahun',
  name: 'Belian Indah Memory',
  date: 'Hari yang istimewa',
  message:
    'Semoga hari ini membawa banyak tawa, pelukan hangat, dan kenangan yang pelan-pelan tinggal selamanya.',

  heroPhoto: {
    src: 'photos/hero-utama.webp',
    alt: 'Foto utama untuk ucapan ulang tahun',
  },

  gallery: {
    eyebrow: 'Galeri',
    title: 'Potret kecil kita',
  },

  photos: [
    {
      src: 'photos/photo-01.webp',
      alt: 'Foto kenangan Belian Indah Memory 01',
      caption: 'hari yang mulai pelan-pelan kusimpan.',
    },
    {
      src: 'photos/photo-02.webp',
      alt: 'Foto kenangan Belian Indah Memory 02',
      caption: 'tawa yang tidak perlu dijelaskan.',
    },
    {
      src: 'photos/photo-03.webp',
      alt: 'Foto kenangan Belian Indah Memory 03',
      caption: 'wajah-wajah yang membuat pulang terasa dekat.',
    },
    {
      src: 'photos/photo-04.webp',
      alt: 'Foto kenangan Belian Indah Memory 04',
      caption: 'siang yang berhenti sebentar untuk kita.',
    },
    {
      src: 'photos/photo-05.webp',
      alt: 'Foto kenangan Belian Indah Memory 05',
      caption: 'cahaya jatuh tepat di tempat yang tepat.',
    },
    {
      src: 'photos/photo-06.webp',
      alt: 'Foto kenangan Belian Indah Memory 06',
      caption: 'hal kecil yang ternyata paling kuingat.',
    },
    {
      src: 'photos/photo-07.webp',
      alt: 'Foto kenangan Belian Indah Memory 07',
      caption: 'pelukan yang masih terasa sampai sekarang.',
    },
    {
      src: 'photos/photo-08.webp',
      alt: 'Foto kenangan Belian Indah Memory 08',
      caption: 'perjalanan kecil tanpa peta, tapi selalu kutemukan.',
    },
    {
      src: 'photos/photo-09.webp',
      alt: 'Foto kenangan Belian Indah Memory 09',
      caption: 'detik yang kubawa pulang tanpa izin.',
    },
    {
      src: 'photos/photo-10.webp',
      alt: 'Foto kenangan Belian Indah Memory 10',
      caption: 'untuk belian, yang tumbuh dengan bahagia.',
    },
  ],

  poem: {
    eyebrow: 'Puisi',
    title: 'Untuk kamu',
    verses: [
      'Aku tidak mengucapkan selamat ulang tahun, tapi...\nTelah lahir dari rahim ibu, sebuah tabah yang diwariskan hingga seperempat lebih masa. dengan ala kadarnya, kusajikan beberapa diatas meja yang semoga kamu berkenan. ini bukan perayaan. hanya saja aku yang tak pandai bercakap, merasa lebih lihai menyajikan sesuap.',
      'dibaliknya kuselipkan doa banyak-banyak. sehatmu yang terjaga, juga baik laku dan bertutur. dihadiahkan padamu segala ingin yang terkumpul dalam amin-amin. semoga dikabulkan; tidak hilang dan berkurang nikmat yang sudah di genggaman.',
      'tumbuhlah sahaja dengan bahagia.',
    ],
  },

  prayer: {
    eyebrow: 'Doa',
    title: 'Semoga untukmu',
    body:
      'Semoga di umur yang baru ini, kamu diberi kesehatan, ketenangan, dan keberanian untuk menjalani hari-hari dengan ringan. Semoga setiap langkahmu dipandu, setiap doamu dikabulkan dengan cara yang terbaik, dan orang-orang di sekitarmu terus menjadi alasan untuk bersyukur. Aamiin.',
    signature: '— Dari saya, dengan penuh harap',
  },

  music: {
    src: 'music/biru.mp3',
    title: 'Biru',
    artist: 'Gabriella Fernaldi',
  },

  footer: 'Dibuat dengan ♥ untuk kamu.',
}

const pad = (number) => String(number).padStart(2, '0')

function renderApp() {
  const galleryCards = content.photos
    .map(
      (photo, index) => `
        <button
          type="button"
          class="photo-card"
          data-photo-index="${index}"
          aria-label="Buka ${photo.caption || `foto ${index + 1}`}"
          data-reveal
          style="--reveal-delay: ${index * 90}ms"
        >
          <span class="photo-card__frame">
            <img
              src="${photo.src}"
              alt="${photo.alt || photo.caption || ''}"
              loading="lazy"
              width="1200"
              height="900"
            />
          </span>
          <span class="photo-card__caption">${photo.caption}</span>
        </button>`,
    )
    .join('')

  const verses = content.poem.verses
    .map(
      (verse, index) => `
        <blockquote class="verse" data-reveal style="--reveal-delay: ${index * 110}ms">
          <span class="verse__number" aria-hidden="true">${pad(index + 1)}</span>
          <p>${verse}</p>
        </blockquote>`,
    )
    .join('')

  document.getElementById('app').innerHTML = `
    <main>
      <section class="hero" id="home">
        <div class="hero__glow" aria-hidden="true"></div>

        <div class="container hero__inner">
          <div class="hero__visual" data-reveal style="--reveal-delay: 60ms">
            <div class="hero__photo-frame">
              <img
                src="${content.heroPhoto.src}"
                alt="${content.heroPhoto.alt || content.name}"
                width="1200"
                height="1600"
              />
            </div>
          </div>

          <div class="hero__copy">
            <p class="eyebrow hero__eyebrow" data-reveal style="--reveal-delay: 140ms">
              ${content.eyebrow}
            </p>

            <h1 class="hero__title" data-reveal style="--reveal-delay: 200ms">
              ${content.title}
            </h1>

            <p class="hero__name" data-reveal style="--reveal-delay: 260ms">
              ${content.name}
            </p>

            <p class="hero__date" data-reveal style="--reveal-delay: 320ms">
              ${content.date}
            </p>

            <p class="hero__message" data-reveal style="--reveal-delay: 380ms">
              ${content.message}
            </p>

            <a
              class="hero__scroll"
              href="#photos"
              aria-label="Scroll ke galeri foto"
              data-reveal
              style="--reveal-delay: 440ms"
            >
              <span>Lihat kenangan</span>
              <span class="hero__scroll-line" aria-hidden="true"></span>
            </a>
          </div>
        </div>
      </section>

      <section class="section gallery" id="photos">
        <div class="container">
          <header class="section-head" data-reveal>
            <p class="eyebrow">${content.gallery.eyebrow}</p>
            <h2 class="section-title">${content.gallery.title}</h2>
            <p class="section-subtitle">Klik foto untuk melihat lebih dekat.</p>
          </header>

          <div class="gallery__grid">${galleryCards}</div>
        </div>
      </section>

      <section class="section poem" id="poem">
        <div class="container poem__inner">
          <header class="section-head section-head--center" data-reveal>
            <p class="eyebrow">${content.poem.eyebrow}</p>
            <h2 class="section-title">${content.poem.title}</h2>
          </header>

          <div class="poem__verses">${verses}</div>
        </div>
      </section>

      <section class="section prayer" id="prayer">
        <div class="container">
          <article class="prayer__card" data-reveal>
            <p class="eyebrow">${content.prayer.eyebrow}</p>
            <h2 class="section-title">${content.prayer.title}</h2>
            <p class="prayer__body">${content.prayer.body}</p>
            <p class="prayer__signature">${content.prayer.signature}</p>
          </article>
        </div>
      </section>
    </main>

    <footer class="footer">
      <div class="container footer__inner">
        <span class="footer__mark" aria-hidden="true">♥</span>
        <p>${content.footer}</p>
      </div>
    </footer>

    <div class="music-player">
      <audio src="${content.music.src}" loop preload="auto"></audio>
      <button
        type="button"
        class="music-player__button"
        aria-pressed="false"
        aria-label="File musik belum tersedia"
      >
        <span class="music-player__icon" aria-hidden="true">♪</span>
        <span class="music-player__label">Musik menyusul</span>
      </button>
    </div>
  `
}

function initReveal() {
  const elements = document.querySelectorAll('[data-reveal]')
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (reduceMotion || !('IntersectionObserver' in window)) {
    elements.forEach((element) => element.classList.add('is-visible'))
    return
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
  )

  elements.forEach((element) => observer.observe(element))
}

let activeLightbox = null

function openLightbox(index) {
  if (activeLightbox) return

  const previouslyFocused = document.activeElement
  const previousOverflow = document.body.style.overflow
  const root = document.createElement('div')

  root.className = 'lightbox'
  root.setAttribute('role', 'presentation')
  root.innerHTML = `
    <div class="lightbox__dialog" role="dialog" aria-modal="true" aria-label="Galeri foto">
      <div class="lightbox__topbar">
        <span class="lightbox__counter"></span>
        <button type="button" class="lightbox__close" aria-label="Tutup galeri">×</button>
      </div>
      <div class="lightbox__stage"></div>
      <div class="lightbox__bottom">
        <p class="lightbox__caption"></p>
        <div class="lightbox__nav">
          <button type="button" aria-label="Foto sebelumnya">←</button>
          <button type="button" aria-label="Foto berikutnya">→</button>
        </div>
      </div>
    </div>`

  document.body.appendChild(root)

  const dialog = root.querySelector('.lightbox__dialog')
  const counter = root.querySelector('.lightbox__counter')
  const stage = root.querySelector('.lightbox__stage')
  const caption = root.querySelector('.lightbox__caption')
  const closeButton = root.querySelector('.lightbox__close')
  const [prevButton, nextButton] = root.querySelectorAll('.lightbox__nav button')

  let current = index

  function render() {
    const photo = content.photos[current]
    counter.textContent = `${current + 1} / ${content.photos.length}`
    caption.textContent = photo.caption || ''

    if (photo.src) {
      stage.innerHTML = `<img src="${photo.src}" alt="${photo.alt || photo.caption || ''}" />`
    } else {
      stage.innerHTML = `
        <div class="lightbox__placeholder" role="img" aria-label="${photo.caption || `Foto ${current + 1}`}">
          <span>${pad(current + 1)}</span>
        </div>`
    }
  }

  function close() {
    document.removeEventListener('keydown', onKeyDown)
    document.body.style.overflow = previousOverflow
    root.remove()
    activeLightbox = null
    previouslyFocused?.focus?.()
  }

  function go(step) {
    current = (current + step + content.photos.length) % content.photos.length
    render()
  }

  function onKeyDown(event) {
    if (event.key === 'Escape') {
      event.preventDefault()
      close()
      return
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      go(-1)
      return
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault()
      go(1)
      return
    }

    if (event.key === 'Tab') {
      const focusable = dialog.querySelectorAll('button:not([disabled])')
      if (!focusable.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
  }

  root.addEventListener('mousedown', (event) => {
    if (event.target === root) close()
  })
  closeButton.addEventListener('click', close)
  prevButton.addEventListener('click', () => go(-1))
  nextButton.addEventListener('click', () => go(1))
  document.addEventListener('keydown', onKeyDown)

  document.body.style.overflow = 'hidden'
  closeButton.focus()
  render()

  activeLightbox = { close }
}

function initGallery() {
  document.querySelectorAll('[data-photo-index]').forEach((button) => {
    button.addEventListener('click', () => openLightbox(Number(button.dataset.photoIndex)))
  })
}

function initMusic() {
  const container = document.querySelector('.music-player')
  const audio = container.querySelector('audio')
  const button = container.querySelector('.music-player__button')
  const icon = button.querySelector('.music-player__icon')
  const label = button.querySelector('.music-player__label')
  const hasFile = Boolean(content.music.src)

  let isPlaying = false
  let showPrompt = false
  let gestureAttached = false

  function detachGesture() {
    if (!gestureAttached) return
    gestureAttached = false
    document.removeEventListener('pointerdown', handleGesture)
    document.removeEventListener('keydown', handleGesture)
  }

  function handleGesture(event) {
    if (event.target instanceof Element && event.target.closest('.music-player')) return

    audio
      .play()
      .then(() => {
        isPlaying = true
        showPrompt = false
        render()
        detachGesture()
      })
      .catch(() => {})
  }

  function attachGesture() {
    if (gestureAttached) return
    gestureAttached = true
    document.addEventListener('pointerdown', handleGesture)
    document.addEventListener('keydown', handleGesture)
  }

  function render() {
    button.setAttribute('aria-pressed', String(isPlaying))
    icon.textContent = isPlaying ? '❚❚' : '♪'
    button.disabled = !hasFile
    button.classList.toggle('music-player__button--prompt', showPrompt && !isPlaying)

    const text = !hasFile
      ? 'Musik menyusul'
      : showPrompt && !isPlaying
        ? 'Ketuk untuk memutar musik'
        : isPlaying
          ? `Memutar ${content.music.title} — ${content.music.artist}`
          : 'Putar musik'

    label.textContent = text
    button.setAttribute('aria-label', hasFile ? text : 'File musik belum tersedia')
  }

  audio.addEventListener('play', () => {
    isPlaying = true
    render()
  })

  audio.addEventListener('pause', () => {
    isPlaying = false
    render()
  })

  button.addEventListener('click', () => {
    if (!hasFile) return

    if (audio.paused) {
      audio
        .play()
        .then(() => {
          showPrompt = false
          render()
        })
        .catch(() => {
          showPrompt = true
          render()
        })
    } else {
      audio.pause()
    }
  })

  render()

  if (!hasFile) return

  audio
    .play()
    .then(() => {
      isPlaying = true
      showPrompt = false
      render()
    })
    .catch(() => {
      isPlaying = false
      showPrompt = true
      render()
      attachGesture()
    })
}

renderApp()
initReveal()
initGallery()
initMusic()
