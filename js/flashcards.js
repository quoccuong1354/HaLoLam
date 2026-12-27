// A bookmark is independent of the spaced repetition schedule.
const starredCards = () => wordBank.filter((c) => state.stars.includes(c.id) && c.l.lang === state.lang)
const starsButton = (c) =>
  btn(
    'starWord:' + c.id,
    i('Star', 18, '', state.stars.includes(c.id)) + (state.stars.includes(c.id) ? 'Đã lưu' : 'Lưu thẻ'),
    'starWord compact ' + (state.stars.includes(c.id) ? 'saved' : ''),
    'aria-pressed="' + state.stars.includes(c.id) + '"',
  )
const wordLang = (c) => (c.l.lang === 'zh' ? 'zh-Hans' : 'en')
function highlightWord(c, hide = false) {
  const index = c.context.toLowerCase().indexOf(c.word)
  if (index < 0) return esc(c.context)
  const end = index + c.word.length
  return (
    esc(c.context.slice(0, index)) +
    '<strong class="gold">' +
    (hide ? '_____' : esc(c.context.slice(index, end))) +
    '</strong>' +
    esc(c.context.slice(end))
  )
}
function articleSource(c){
 if(!c.article)return ''
 const para=c.l.body.split(/\n\n/).find(p=>p.includes(c.context))
 const source=c.word==='promptly'?'<p class="mt8 sm purple"><a target="_blank" rel="noopener noreferrer" href="https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/personal-pronouns">British Council · Đại từ tân ngữ ↗</a></p>':''
 return source+(para?'<details class="readingExcerpt mt16"><summary class="purple sm">Đọc cả đoạn trong bài</summary><p lang="en" class="mt8">'+esc(para)+'</p></details>':'')
}
function wordDetails(c) {
  return `<div class="usageLine"><span lang="${wordLang(c)}">${highlightWord(c)}</span>${c.roman ? '<div class="pinyin mt8">' + c.roman + '</div>' : ''}${c.vi ? '<p class="sm mt8">' + c.vi + '</p>' : ''}</div><p class="sm mt16 row g10 noteLine">${i('Lightbulb', 17, 'gold')}${esc(c.note)}</p>${articleSource(c)}`
}
function wordExample(c) {
  return `<details class="exampleNote mt16" ${state.examples[c.id] ? 'open' : ''}><summary class="sm purple">Đặt câu của bạn</summary><textarea id="exampleText" lang="${wordLang(c)}" aria-label="Câu của bạn" maxlength="500" class="mt8" placeholder="${c.pinyin ? 'Viết một câu với chữ này…' : 'Write your own sentence…'}">${esc(state.examples[c.id])}</textarea><p class="tiny mt8">Lưu cùng tiến độ để bạn tự xem lại.</p></details>`
}
function bindExample(c) {
  const field = modal.open ? $('#modal #exampleText') : $('#exampleText')
  if (field)
    field.oninput = (e) => {
      if (e.target.value.trim()) state.examples[c.id] = e.target.value
      else delete state.examples[c.id]
      save()
    }
}
function showGloss(id) {
  const c = byCardId(id)
  if (!c || c.l.lang !== state.lang) return
  openModal(
    esc(c.word),
    `<section class="glossBox"><div class="between g12 mb16"><div>${c.pinyin ? '<p class="pinyin">' + c.pinyin + '</p>' : ''}<h3 class="gold">${c.meaning}</h3></div>${starsButton(c)}</div>
 ${wordDetails(c)}${wordExample(c)}
 <div class="row g12 wrap mt20">${link('vocab/' + c.pack, i('Boxes', 18) + 'Học bộ thẻ', 'cta btn lg')}${state.schedule[id] ? link('review/' + c.pack, 'Ôn trong câu', 'purple sm bold') : btn('enrolWord:' + id, 'Thêm vào lịch ôn', 'compact')}</div></section>`,
  )
  bindExample(c)
}
function studyLabel(p) {
  return p.source + ' · ' + (p.l.level || p.l.topic)
}
function vocabPage(id) {
  const pack = findPack(id)
  if (pack && pack.lang === state.lang) return startFlash(pack.id)
  if (id === 'stars' && starredCards().length) return startFlash(id)
  view.kind = 'all'
  view.term = ''
  const zh = state.lang === 'zh'
  const savedCount = starredCards().length
  const total = cardList().length
  const nextDeck =
    decks.find((p) => p.lang === state.lang && p.cards.some((c) => !state.schedule[c.id])) ||
    decks.find((p) => p.lang === state.lang)
  const due = dueCards().length
  const choices = [
    ['all', 'Tất cả'],
    ...(!zh
      ? [
          ['reading', 'Bài đọc'],
          ['listening', 'Bài nghe'],
        ]
      : []),
    ['stars', 'Đã lưu · ' + savedCount],
  ]
  main.innerHTML = `<div class="pageTitle between"><h1>Từ vựng</h1>${tag(i('Boxes', 16) + total + ' flashcard', 'g')}</div>
 <section class="panel vocabHero">
 ${art(zh ? 'tea' : 'books')}<div class="rel"><div class="kicker gold row g8 mb12">${i('Layers3', 19)}${langs[state.lang]} · ${cardList(false).length} / ${total} thẻ trong lịch</div>
 <h2 class="serif">Học từ trong ngữ cảnh</h2><p class="mt8">${zh ? 'Đoán nghĩa của chữ trong câu. Lật thẻ để xem pinyin và cách dùng.' : 'Đoán nghĩa từ câu gốc, lật thẻ để kiểm tra rồi dùng từ trong câu mới.'}</p>
 <div class="row g16 wrap mt20">${link('vocab/' + nextDeck.id, i('Boxes', 19) + 'Học 4 thẻ', 'cta btn lg')}${due ? link('review/start', 'Ôn ' + due + ' thẻ đến hạn ' + i('ArrowRight', 16), 'row g6 silver bold sm') : link('review', 'Lịch ôn ' + i('ArrowRight', 16), 'row g6 silver bold sm')}</div></div>
 </section>
 <div class="between filters g16 studyFilters mt24"><div class="row g8 chips">${choices.map(([key, label]) => btn('wordFilter:' + key, label, 'compact ' + (key === 'all' ? 'selected' : ''), 'aria-pressed="' + (key === 'all') + '"')).join('')}</div>
 ${studySearch(zh ? 'Tìm chữ, pinyin hoặc nghĩa…' : 'Tìm từ, nghĩa hoặc chủ đề…')}</div>
 <div id="wordResults" class="mt20"></div>`
  $('#studySearch').oninput = (e) => {
    view.term = e.target.value
    wordList()
  }
  wordList()
}
function wordList() {
  const el = $('#wordResults')
  const term = normalize(view.term)
  const groups = decks.filter(
    (p) =>
      p.lang === state.lang &&
      (view.kind === 'reading' ? p.id.startsWith('r') : view.kind === 'listening' ? !p.id.startsWith('r') : true),
  )
  const byName = (p) => normalize(p.title + ' ' + p.l.topic + ' ' + p.source).includes(term)
  const matches = groups.flatMap((p) =>
    p.cards.filter(
      (c) =>
        (view.kind !== 'stars' || state.stars.includes(c.id)) &&
        (byName(p) || normalize([c.word, c.meaning, c.pinyin, c.context].join(' ')).includes(term)),
    ),
  )
  if (!matches.length) {
    el.innerHTML = `<div class="panel pad"><h3>${view.kind === 'stars' && !term ? 'Chưa có thẻ đã lưu' : 'Không tìm thấy từ phù hợp'}</h3><p class="mt8 mb16">Bấm ngôi sao trên thẻ hoặc trong bài đọc để lưu từ bạn muốn học riêng.</p>${btn('allWords', 'Xem tất cả')}</div>`
    return
  }
  if (term || view.kind === 'stars') {
    el.innerHTML = `<div class="between wrap g12 mb16"><span class="muted sm">${matches.length} kết quả</span>${view.kind === 'stars' ? link('vocab/stars', i('Star', 17) + 'Học bộ đã lưu (' + starredCards().length + ')', 'cta btn lg') : ''}</div><div class="packs">${matches.map((c) => `<div class="panel wordMatch between g12">${plain('gloss:' + c.id, '<span><b class="purple" lang="' + wordLang(c) + '">' + c.word + '</b> ' + (c.pinyin || '') + '<small>' + c.meaning + '</small></span>', 'grow')}${starsButton(c)}</div>`).join('')}</div>`
  } else {
    el.innerHTML = `<div class="packs wordPacks">${groups
      .map((p) => {
        const count = p.cards.filter((c) => state.schedule[c.id]).length
        return `<section class="panel wordPack"><div class="row g16"><div class="rel thumb">${art(p.l.art)}</div><div class="grow"><div class="muted tiny">${studyLabel(p)}</div><h3 lang="${p.lang}">${p.title}</h3></div></div>
   <div class="packWords">${p.cards.map((c) => plain('gloss:' + c.id, esc(c.word), 'sm silver', 'lang="' + wordLang(c) + '"')).join('')}</div>
   <div class="between wrap g12 packActions">${link('vocab/' + p.id, 'Học 4 thẻ ' + i('ArrowRight', 16), 'row g8 bold purple')}${link('review/' + p.id, 'Điền từ trong câu', 'sm silver')}<span class="tiny muted">${count}/4 trong lịch</span></div></section>`
      })
      .join('')}</div>`
  }
}
function startFlash(id) {
  const pack = findPack(id)
  const cards = id === 'stars' ? starredCards() : pack.cards
  view.flash = {
    id,
    cards: cards.slice(),
    n: 0,
    title: pack?.title || 'Thẻ đã lưu',
    flipped: false,
    reverse: false,
    marks: [],
    mistakes: [],
    firstCount: cards.length,
  }
  flashShell()
}
function flashShell() {
  const f = view.flash,
    p = findPack(f.id)
  main.innerHTML = `<div class="flashShell"><div class="between flashTop wrap g12">${link('vocab', i('ArrowLeft', 18) + 'Từ vựng', 'row g8 muted sm')}${p?.id.startsWith('r') ? link('read/' + p.l.id, i('BookOpen', 17) + 'Mở bài đọc', 'row g8 purple sm') : p ? link(lessonUrl(p.l, 0), i(p.lang === 'zh' ? 'BookOpen' : 'Headphones', 17) + 'Về bài học', 'row g8 purple sm') : ''}</div>
 <div class="between wrap g12 mb20"><h1>${f.title}</h1><div id="flashMode"></div></div>
 <div id="flashArea"></div></div>`
  showFlash()
}
function showFlash() {
  const f = view.flash,
    c = f.cards[f.n],
    area = $('#flashArea')
  const pack = findPack(c?.pack)
  if (!c) {
    $('#flashMode').innerHTML = ''
    const count = f.marks.filter((x) => x === 'right').length
    const missed = f.mistakes.length
    const canReview = f.id !== 'stars' || starredCards().length > 0
    area.innerHTML = `<section class="panel pad mid flashEnd"><div class="center gold mb20">${i('Award', 52)}</div><h2 class="serif">Đã học ${f.firstCount} thẻ</h2><p class="mt16">Bạn tự đánh giá nhớ được ${count} / ${f.firstCount} thẻ ngay lượt đầu.</p>
   ${missed ? '<p class="mt8">Đã luyện lại ' + missed + ' thẻ cần nhớ thêm.</p>' : ''}
   <div class="center g16 mt24 wrap">${canReview ? link('review/' + f.id, 'Điền từ trong câu' + i('ArrowRight', 18), 'cta btn lg') : ''}${link('vocab', 'Chọn bộ khác', 'purple bold')}</div></section>`
    drawHeader()
    return
  }
  const zh = pack.lang === 'zh'
  const back = f.flipped
  const repeated = f.n >= f.firstCount
  const pos = repeated ? f.n - f.firstCount : f.n
  const max = repeated ? f.mistakes.length : f.firstCount
  const reverse = repeated || f.reverse
  $('#flashMode').innerHTML = repeated
    ? tag('Luyện lại', 'g')
    : btn(
        'reverseCard',
        i('RotateCw', 16) + (f.reverse ? 'Đổi sang đoán nghĩa' : 'Đổi sang điền từ'),
        'compact',
        'aria-pressed="' + f.reverse + '" title="Đổi chiều học"',
      )
  const status = state.schedule[c.id]
  const early = status?.due > dateKey() || status?.last === dateKey()
  const source = reverse ? highlightWord(c, true) : highlightWord(c)
  area.innerHTML = `<div class="between sm mb12"><span class="row g8 gold">${i('Layers3', 18)}${repeated ? 'Luyện lại' : 'Thẻ'} ${pos + 1} / ${max}</span><span class="muted tiny">${early || repeated ? 'Luyện thêm · Giữ lịch ôn' : isProbe(status) ? 'Kiểm tra 7 ngày trong Ôn tập' : status ? 'Đến hạn' : 'Thẻ mới'}</span></div>
 <div class="studyMeter flashMeter mb20"><span style="width:${((pos + 1) * 100) / max}%"></span></div>
 <section class="panel flashCard ${back ? 'flipped' : ''}">
 <div class="between flashMeta"><span class="kicker silver">${studyLabel(pack)}</span>${starsButton(c)}</div>
 ${
   back
     ? `<div class="flashBack"><div class="mid"><h2 class="serif" lang="${wordLang(c)}">${c.word}</h2>${c.pinyin ? '<div class="pinyin mt8">' + c.pinyin + '</div>' : ''}<h3 class="gold mt8 mb20">${c.meaning}</h3></div>
 ${wordDetails(c)}${zh||c.article&&c.word!=='promptly' ? '' : '<div class="contextExtra"><div class="kicker purple mb8">Một ngữ cảnh khác</div><span lang="en">' + esc(inContext(c.ex2, c.word)) + '</span>'+(c.article?'<p class="sm mt8">Cảm ơn bạn đã trả lời thắc mắc của tôi nhanh như vậy.</p><a class="purple tiny" target="_blank" rel="noopener noreferrer" href="https://tatoeba.org/en/sentences/show/1590805">Tatoeba · TopMan · CC BY 2.0 FR ↗</a>':'')+'</div>'}
 ${wordExample(c)}</div>`
     : `<button type="button" class="plain flashFront" data-do="flipCard">
 <span class="kicker purple">${reverse ? 'Cụm từ nào còn thiếu?' : 'Đoán nghĩa trong câu'}</span>
 <strong class="serif" lang="${reverse ? 'vi' : wordLang(c)}">${reverse ? c.meaning : c.word}</strong>
 <span class="flashSentence" lang="${wordLang(c)}">${source}</span>
 <span class="turnHint">${i('RotateCw', 18)}Lật thẻ</span></button>`
 }
 </section>
 ${
   back
     ? `<div class="between mt20 g12 wrap"><span class="sm silver">Bạn nhớ đến đâu?</span>${plain('flipCard', i('RotateCcw', 16) + 'Mặt trước', 'muted sm')}</div><div class="rateRow mt12">
 ${btn('rateCard:again', 'Chưa nhớ', 'need')}${btn('rateCard:hint', 'Còn lúng túng', 'unsure')}${btn('rateCard:right', 'Đã nhớ' + i('Check', 18), 'cta')}</div>`
     : `<div class="between mt20 wrap g12">${plain('shuffleFlash', i('Boxes', 17) + 'Trộn thẻ còn lại', 'muted sm', '' + (max - pos < 2 ? 'disabled' : ''))}${plain('scheduleInfo', i('History', 16) + 'Cách tính lịch', 'muted sm')}</div>`
 }`
  bindExample(c)
}
Object.assign(actions, {
  gloss: showGloss,
  starWord: (id, node) => {
    const c = byCardId(id)
    const was = state.stars.includes(id)
    state.stars = was ? state.stars.filter((v) => v !== id) : [...state.stars, id]
    save()
    node.outerHTML = starsButton(c)
    if ($('#wordResults')) {
      const chip = $('[data-do="wordFilter:stars"]')
      chip.textContent = 'Đã lưu · ' + starredCards().length
      wordList()
    }
    notify(was ? 'Đã bỏ lưu thẻ' : 'Đã lưu vào Từ vựng → Đã lưu')
  },
  enrolWord: (id, node) => {
    state.schedule[id] ??= { step: 0, due: dateKey(), probe: addDays(dateKey(), 7) }
    save()
    drawHeader()
    node.textContent = 'Đã vào lịch ôn'
    node.disabled = true
    if ($('#wordResults')) wordList()
  },
  allWords: () => vocabPage(),
  wordFilter: (kind) => {
    view.kind = kind
    $$('.studyFilters .chips button').forEach((b) => {
      const on = b.dataset.do === 'wordFilter:' + kind
      b.classList.toggle('selected', on)
      b.setAttribute('aria-pressed', on)
    })
    wordList()
  },
  flipCard: () => {
    view.flash.flipped = !view.flash.flipped
    showFlash()
    if (view.flash.flipped) {
      $('.flashBack h2')?.setAttribute('tabindex', '-1')
      $('.flashBack h2')?.focus({ preventScroll: true })
      if ($('.rateRow').getBoundingClientRect().bottom > innerHeight - (innerWidth <= 850 ? 85 : 10))
        $('.flashCard').scrollIntoView({ block: 'start' })
    } else $('.flashFront')?.focus({ preventScroll: true })
  },
  reverseCard: () => {
    const f = view.flash
    f.flipped = false
    f.reverse = !f.reverse
    showFlash()
  },
  shuffleFlash: () => {
    const f = view.flash
    const last = f.n < f.firstCount ? f.firstCount : f.cards.length
    const changed = shuffle(f.cards.slice(f.n, last))
    if (changed[0] === f.cards[f.n]) changed.push(changed.shift())
    f.cards.splice(f.n, last - f.n, ...changed)
    showFlash()
  },
  rateCard: (outcome) => {
    const f = view.flash,
      c = f.cards[f.n]
    if (!f.flipped || !c) return
    if (f.n < f.firstCount) {
      f.marks.push(outcome)
      if (outcome !== 'right') {
        f.mistakes.push(c)
        f.cards.push(c)
      }
      if (!isProbe(state.schedule[c.id])) gradeScheduledCard(c.id, outcome)
    }
    f.n++
    f.flipped = false
    activity()
    save()
    drawHeader()
    showFlash()
    window.scrollTo(0, 0)
    $('.flashFront')?.focus({ preventScroll: true })
  },
})
