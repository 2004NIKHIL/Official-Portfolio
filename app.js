document.addEventListener('DOMContentLoaded', () => {
  // Refresh pe hamesha top se start
  if ('scrollRestoration' in window.history) {
    window.history.scrollRestoration = 'manual'
  }
  window.scrollTo(0, 0)

  // ABOUT SECTION line-by-line typewriter trigger
  const aboutSection = document.querySelector('.about-section')
  if (aboutSection) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            aboutSection.classList.add('about-animate')
            observer.unobserve(aboutSection) // ek hi baar animation
          }
        })
      },
      { threshold: 0.3 } // 30% about section dikhte hi animation chalega
    )

    observer.observe(aboutSection)
  }
})
// ========== RESUME SLIDER DRAG LOGIC ==========
document.addEventListener('DOMContentLoaded', () => {
  const slider = document.querySelector('.resume-slider')
  const track = document.querySelector('.slider-track')
  const thumb = document.querySelector('.slider-thumb')
  const fill = document.querySelector('.slider-fill')

  if (!slider || !track || !thumb || !fill) return

  let isDragging = false
  let startX = 0
  let currentX = 0
  let maxX = 0
  let opened = false

  function getClientX(e) {
    if (e.touches && e.touches.length > 0) return e.touches[0].clientX
    return e.clientX
  }

  function startDrag(e) {
    if (opened) return
    isDragging = true
    const trackRect = track.getBoundingClientRect()
    maxX = trackRect.width - thumb.offsetWidth - 5 // 5px padding right
    startX = getClientX(e) - thumb.offsetLeft

    document.addEventListener('mousemove', onDrag)
    document.addEventListener('touchmove', onDrag)
    document.addEventListener('mouseup', endDrag)
    document.addEventListener('touchend', endDrag)
  }

  function onDrag(e) {
    if (!isDragging) return
    e.preventDefault()

    currentX = getClientX(e) - startX
    if (currentX < 5) currentX = 5
    if (currentX > maxX) currentX = maxX

    thumb.style.left = currentX + 'px'
    const progress = (currentX - 5) / (maxX - 5)
    fill.style.width = Math.max(0, progress * 100) + '%'
  }

  function endDrag() {
    if (!isDragging) return
    isDragging = false

    const progress = (currentX - 5) / (maxX - 5)

    // threshold: if dragged > 80%, open resume
    if (progress > 0.8 && !opened) {
      opened = true
      slider.classList.add('opened')

      // TODO: yahan apna actual resume link daal
      // e.g. "resume.pdf" ya Google Drive link
      window.open('autoCV.pdf', '_blank')

      // Slider ko phir se reset karna ho to neeche wala uncomment kar sakta hai:
      setTimeout(() => {
        slider.classList.remove('opened')
        thumb.style.left = '5px'
        fill.style.width = '0%'
        opened = false
      }, 1500)
    } else {
      // wapas left pe snap back
      thumb.style.left = '5px'
      fill.style.width = '0%'
    }

    document.removeEventListener('mousemove', onDrag)
    document.removeEventListener('touchmove', onDrag)
    document.removeEventListener('mouseup', endDrag)
    document.removeEventListener('touchend', endDrag)
  }

  thumb.addEventListener('mousedown', startDrag)
  thumb.addEventListener('touchstart', startDrag)
})
