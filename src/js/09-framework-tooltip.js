;(function () {
  'use strict'
  // One tooltip for every Axoniq Framework mark. The browser's own tooltip (the title attribute) shows only after
  // a second, and one made with ::after is cut off by the scrolling navigation.
  var MARKS = '.advanced-framework, .premium-mark, .axoniq-feature-link'
  var DELAY = 60
  var GAP = 8

  var config = (document.getElementById('site-script') || { dataset: {} }).dataset
  var uiRootPath = config.uiRootPath == null ? '.' : config.uiRootPath
  var tip, current, title, timer

  function create () {
    tip = document.createElement('div')
    tip.id = 'framework-tooltip'
    tip.className = 'framework-tooltip'
    tip.setAttribute('role', 'tooltip')
    tip.innerHTML =
      '<span class="framework-tooltip-logo"><img alt=""></span>' +
      '<span><strong>Axoniq Framework</strong>' +
      'A commercial module on top of Axon Framework. Production use needs a license.</span>'
    tip.querySelector('img').src = uiRootPath + '/img/axoniq-framework.svg'
    document.body.appendChild(tip)
  }

  function place () {
    var mark = current.getBoundingClientRect()
    var width = document.documentElement.clientWidth
    var menu = current.closest('.drawer')
    var beside = menu && menu.getBoundingClientRect().right + GAP
    // Beside the menu, as below the mark it covers the next items
    if (beside && beside + tip.offsetWidth + GAP <= width) {
      tip.classList.remove('is-above')
      tip.style.left = beside + 'px'
      tip.style.top = Math.min(mark.top, window.innerHeight - tip.offsetHeight - GAP) + 'px'
      return
    }
    var left = Math.max(GAP, Math.min(mark.left, width - tip.offsetWidth - GAP))
    var above = mark.bottom + GAP + tip.offsetHeight > window.innerHeight
    tip.classList.toggle('is-above', above)
    tip.style.left = left + 'px'
    tip.style.top = (above ? mark.top - GAP - tip.offsetHeight : mark.bottom + GAP) + 'px'
  }

  function show (mark) {
    if (mark === current) return
    hide()
    current = mark
    title = mark.getAttribute('title')
    if (title) mark.removeAttribute('title')
    timer = setTimeout(function () {
      if (!tip) create()
      place()
      tip.classList.add('is-shown')
    }, DELAY)
  }

  function hide () {
    clearTimeout(timer)
    if (current && title) current.setAttribute('title', title)
    current = title = null
    if (tip) tip.classList.remove('is-shown')
  }

  function markOf (target) {
    if (!target || !target.closest) return null
    // With the keyboard, the link around the mark has the focus
    return target.closest(MARKS)
  }

  document.addEventListener('mouseover', function (e) {
    var mark = markOf(e.target)
    if (mark) show(mark)
    else hide()
  })
  document.addEventListener('focusin', function (e) {
    var mark = markOf(e.target) || (e.target.matches(':focus-visible') && e.target.querySelector(MARKS))
    if (mark) show(mark)
  })
  document.addEventListener('focusout', hide)
  document.addEventListener('mouseleave', hide)
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') hide()
  })
  window.addEventListener('scroll', hide, true)
})()
