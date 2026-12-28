const audio = document.querySelector<HTMLButtonElement>('.audio')!
const menu = document.querySelector<HTMLButtonElement>('.menu')!
const nav = document.querySelector('nav')!
const links = Array.from(nav.querySelectorAll('a'))
const sections = links.map(link => document.querySelector<HTMLElement>(link.hash)!)
let context: AudioContext | undefined

// Short synthesized UI sound. No network requests or background music.
function pop(frequency = 580) {
  if (!context || audio.ariaPressed !== 'true') return
  const osc = context.createOscillator()
  const gain = context.createGain()
  const t = context.currentTime
  osc.frequency.setValueAtTime(frequency, t)
  osc.frequency.exponentialRampToValueAtTime(frequency * 1.55, t + .085)
  gain.gain.setValueAtTime(0, t)
  gain.gain.linearRampToValueAtTime(.06, t + .01)
  gain.gain.exponentialRampToValueAtTime(.0001, t + .14)
  osc.connect(gain).connect(context.destination)
  osc.start(t)
  osc.stop(t + .15)
}
if (!window.AudioContext) audio.hidden = true
audio.addEventListener('click', () => {
  const enable = audio.ariaPressed !== 'true'
  if (enable) {
    context ??= new AudioContext()
    void context.resume()
  }
  audio.ariaPressed = String(enable)
  audio.title = enable ? '关闭音效' : '开启音效'
})

function setMenu(open: boolean) {
  menu.ariaExpanded = String(open)
  menu.ariaLabel = open ? '收起导航' : '展开导航'
  nav.classList.toggle('open', open)
}
menu.addEventListener('click', () => setMenu(menu.ariaExpanded !== 'true'))
document.addEventListener('click', event => {
  if (!(event.target instanceof Element)) return
  if (event.target.closest('a,button')) pop()
  if (!event.target.closest('.menu')) setMenu(false)
})
document.addEventListener('keydown', event => {
  if (menu.ariaExpanded !== 'true' || event.key !== 'Escape') return
  setMenu(false)
  menu.focus()
})
document.addEventListener('focusin', event => {
  if (event.target instanceof Element && !event.target.closest('header')) setMenu(false)
})
function updateNav() {
  const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2
  // Tall screens can share a scroll position for the final two anchors.
  const target = links.findIndex(link => link.hash === location.hash)
  const atTarget = target >= 0 && sections[target].getBoundingClientRect().top >= nav.closest('header')!.offsetHeight - 2
  const active = bottom ? (atTarget ? target : sections.length - 1) :
    sections.reduce((prev, section, i) => section.getBoundingClientRect().top <= innerHeight * .35 ? i : prev, 0)
  if (links[active].ariaCurrent === 'location') return
  links.forEach((link,i) => { link.ariaCurrent = active === i ? 'location' : null })
}
window.addEventListener('scroll', updateNav, { passive: true })
window.addEventListener('hashchange', updateNav)
window.addEventListener('resize', updateNav)
updateNav()

