// A reading has a separate first-attempt score and can be retried without changing it.
function studyStats() {
  const isEN = state.lang === 'en'
  const rs = texts.map(recordOf),
    answers = rs.flatMap((r) => r.readAnswers)
  const items = cardList()
  return `<div class="studyStats">${isEN ? link('reading', i('BookOpen', 18, 'gold') + '<span><b>Đọc hiểu · ' + rs.filter((r) => r.readDone).length + ' / ' + rs.length + ' bài</b><small>' + (answers.length ? 'Đúng ' + answers.filter(Boolean).length + ' / ' + answers.length + ' câu lần đầu' : 'Làm bài đọc đầu tiên') + '</small></span>' + i('ChevronRight', 17, 'muted')) : link('hsk', i('PencilLine',18,'gold')+'<span><b>Hán tự · '+Object.keys(state.hsk.written).filter(c=>hanziIndex[c]).length+' / '+Object.keys(hanziIndex).length+' chữ đã viết</b><small>'+Object.keys(state.hsk.written).filter(c=>hanziIndex[c]&&state.hsk.written[c].free).length+' chữ tự viết đúng không cần mẫu</small></span>'+i('ChevronRight',17,'muted'))}${link('vocab', i('Boxes', 18, 'purple') + '<span><b>Từ vựng · ' + items.filter((c) => c.stat).length + ' / ' + items.length + ' thẻ trong lịch</b><small>' + starredCards().length + ' thẻ đã lưu · ' + items.filter((c) => state.examples[c.id]?.trim()).length + ' câu tự đặt</small></span>' + i('ChevronRight', 17, 'muted'))}</div>`
}
function readingStatus(t) {
  const r = recordOf(t)
  if (r.readingAgain) return 'Đang đọc lại'
  if (r.readDone) return 'Đã xong · ' + r.readAnswers.filter(Boolean).length + '/' + t.questions.length
  if (r.readChoices.length || r.readAnswers.length) return 'Đang đọc'
  return t.topic
}
function readingHub() {
  view.filter = 'all'
  view.term = ''
  view.level = ''
  const done = texts.filter((t) => recordOf(t).readDone).length
  main.innerHTML = `<div class="pageTitle between"><h1>Đọc hiểu</h1>${tag(i('CircleCheck', 16) + done + ' / ' + texts.length + ' bài', 'g')}</div>
 <div class="between filters g16 studyFilters">
 <div class="row g8 chips">${[
   ['all', 'Tất cả'],
   ['long', 'Bài dài'],
   ['active', 'Đang đọc'],
   ['saved', 'Đã lưu'],
   ['done', 'Đã xong'],
 ]
   .map(([key, label]) =>
     btn(
       'readFilter:' + key,
       label,
       'compact ' + (key === 'all' ? 'selected' : ''),
       'aria-pressed="' + (key === 'all') + '"',
     ),
   )
   .join('')}</div>
 <div class="row g12 searchTools"><select id="readLevel" aria-label="Mức đọc"><option value="">Mọi mức</option><option>B1+</option><option>B2</option></select>${studySearch('Tìm chủ đề hoặc từ…')}</div>
 </div><div id="readList" class="library"></div>`
  $('#studySearch').oninput = (e) => {
    view.term = e.target.value
    readingList()
  }
  $('#readLevel').onchange = (e) => {
    view.level = e.target.value
    readingList()
  }
  readingList()
}
function studySearch(placeholder) {
  return `<label class="search row g10">${i('Search', 18, 'muted')}<input type="search" placeholder="${placeholder}" aria-label="${placeholder}" id="studySearch"></label>`
}
function readingList() {
  const visible = texts.filter((t) => {
    const r = recordOf(t)
    const match = normalize([t.title, t.topic, t.body, t.source, ...t.cards.map((c) => c[1])].join(' ')).includes(
      normalize(view.term),
    )
    return (
      match &&
      (!view.level || view.level === t.level) &&
      {
        all: true,
        saved: saved(t),
        long: !t.linked,
        active: r.readingAgain || (!r.readDone && r.readAnswers.length),
        done: r.readDone,
      }[view.filter]
    )
  })
  $('#readList').innerHTML =
    visible
      .map((t) => {
        const r = recordOf(t)
        return `<article class="panel tile readingTile"><div class="rel cover">${art(t.art, 'shadow')}${tag(t.level, 'g')}${ib('bookmark:' + t.id, 'Bookmark', saved(t) ? 'Bỏ dấu lưu' : 'Lưu bài', saved(t) ? 'gold marked' : '')}<div class="readingSource kicker">${t.source}</div></div>
  <div class="pad grow col"><div class="between g12 sm mb12"><span class="purple">${readingStatus(t)}</span><span class="row g6 muted">${i('Clock3', 15)}${readMinutes(t)} phút</span></div>
  <h2 class="serif" lang="en">${t.title}</h2><p class="sm mt8 mb20">${wordCount(t.body)} từ · ${t.questions.length} câu hỏi · 4 flashcard</p>
  <div class="between auto">${link('read/' + t.id, (r.readingAgain ? 'Đọc tiếp' : r.readDone ? 'Xem lại' : r.readAnswers.length ? 'Đọc tiếp' : 'Đọc bài') + i('ArrowRight', 17), 'row g8 purple bold stretch')}${link('vocab/r' + t.id, i('Boxes', 16) + 'Học từ', 'row g6 sm silver deckShortcut')}</div></div></article>`
      })
      .join('') ||
    `<section class="panel pad empty"><h3 class="mb16">Không có bài phù hợp</h3>${btn('allReads', 'Xem tất cả bài đọc')}</section>`
}
function readPage(t) {
  const r = rec(t)
  view.q = r.readChoices.length
  view.completed = r.readDone && !r.readingAgain
  view.gloss = true
  main.innerHTML = `<div class="crumbs between readCrumbs">${link('reading', i('ArrowLeft', 18) + 'Đọc hiểu', 'row muted g8')}<div class="row g12">${tag(t.level, 'g')}<span class="sm muted">${wordCount(t.body)} từ · ${readMinutes(t)} phút</span><div id="bookmark">${saveButton(t)}</div></div></div>
 <div class="lesson-grid reading">
 <article class="panel" id="passage"><div class="rel scene">${art(t.art, 'shadow')}<div class="caption"><div class="kicker gold mb8">${t.source}</div><h1 lang="en">${t.title}</h1></div></div>
 <div class="between passageTools wrap g10"><div id="glossSwitch"></div>${link('vocab/r' + t.id, i('Boxes', 16) + '4 flashcard', 'purple row g6 sm')}</div>
 <div id="readCopy" class="readText" lang="en"></div>
 <div class="passageEnd between wrap g12">${plain('toQuestions', i('ArrowRight', 17) + 'Đến câu hỏi', 'purple sm bold')}${plain('notes', i('NotebookPen', 17) + 'Ghi chú', 'sm muted')}</div></article>
 <section id="questions" tabindex="-1" class="panel pad col"></section></div>
 <div class="stagefoot"><div class="row g8 muted sm">${i('Lightbulb', 17)}Chạm vào cụm từ màu tím để xem cách dùng và lưu thẻ.</div>${t.linked ? link(resume(findLesson(t.id)), 'Bài học liên quan ' + i('ArrowRight', 17), 'row sm g8 purple') : link('reading', 'Chọn bài khác ' + i('ArrowRight', 17), 'row sm g8 purple')}</div>`
  readTask()
}
// Compute word and evidence boundaries on the original string. A phrase may
// overlap a clue without breaking the clickable text or exposing markup.
function paintPassage() {
  const t = lesson
  const clue = view.checked ? t.questions[view.q]?.[4] : ''
  const deck = findPack('r' + t.id)
  const first = clue ? t.body.indexOf(clue) : -1
  const last = first < 0 ? -1 : first + clue.length
  const marks = view.gloss
    ? deck.cards
        .map((c) => ({ c, start: t.body.toLowerCase().indexOf(c.word), length: c.word.length }))
        .filter((o) => o.start !== -1)
    : []
  const boundaries = [0, t.body.length, ...marks.flatMap((o) => [o.start, o.start + o.length])]
  if (first >= 0) boundaries.push(first, last)
  const breaks = [...new Set(boundaries)].sort((a, b) => a - b)
  const html = breaks
    .slice(1)
    .map((end, index) => {
      const pos = breaks[index],
        word = marks.find((m) => m.start <= pos && pos < m.start + m.length)?.c
      const excerpt = esc(t.body.slice(pos, end))
      const text = word ? btn('gloss:' + word.id, excerpt, 'glossWord') : excerpt
      return first >= 0 && pos >= first && pos < last ? '<mark class="evidence">' + text + '</mark>' : text
    })
    .join('')
  $('#readCopy').innerHTML = html
    .split('\n\n')
    .map((body, j) => `<p><span class="paraNo" aria-hidden="true">${two(j + 1)}</span>${body}</p>`)
    .join('')
  $('#glossSwitch').innerHTML = plain(
    'toggleGloss',
    i('ScanText', 17) + (view.gloss ? 'Ẩn từ gợi ý' : 'Hiện từ gợi ý'),
    'silver sm',
    'aria-pressed="' + view.gloss + '"',
  )
}
function scrollStudy(selector) {
  const target = $(selector)
  target?.scrollIntoView({ block: 'start' })
  target?.focus({ preventScroll: true })
}
function readTask() {
  const t = lesson,
    r = rec(t),
    panel = $('#questions'),
    total = t.questions.length
  paintPassage()
  if (view.completed) return readingReport()
  const q = t.questions[view.q]
  if (q) {
    const [prompt, opts, answer, why, clue, skill] = q
    panel.innerHTML = `<div class="between mb16 wrap g8"><div class="kicker row purple g8">${i('BookOpen', 18)}Câu ${view.q + 1} / ${total}</div><span class="sm gold">${skill}</span></div>
 <div class="studyMeter mb20">${t.questions.map((_, n) => '<span class="' + (view.q === n ? 'active' : view.q > n ? 'filled' : '') + '"></span>').join('')}</div>
 <h2 class="question mb20" lang="en">${prompt}</h2>
 <div class="col g12" lang="en">${opts.map((choice, k) => optUI('readSelect', k, 'ABC'[k], choice, view.choice === k, view.checked, k === answer)).join('')}</div>
 ${
   view.checked
     ? `<div class="feedback mt16" role="status"><b class="${answer === view.choice ? 'purple' : 'gold'}">${answer === view.choice ? 'Chính xác' : 'Đáp án ' + 'ABC'[answer]}</b>
 <p class="sm mt8">${why}</p><blockquote class="clue" lang="en">${esc(clue)}</blockquote>${plain('showClue', i('ScanText', 17) + 'Xem trong bài', 'purple sm')}</div>`
     : ''
 }
 <div class="between g12 wrap mt24">${view.checked ? primary('readNext', view.q === total - 1 ? 'Viết phản hồi' : 'Câu tiếp') : primary('readCheck', 'Kiểm tra', 'Check', view.choice == null)}${plain('toPassage', i('BookOpen', 16) + 'Đọc lại', 'muted sm')}</div>`
  } else {
    panel.innerHTML = `<div class="kicker row purple g8 mb20">${i('Feather', 19)}Viết phản hồi ngắn</div><h2 class="question mb16" lang="en">${t.task}</h2>
 <p class="sm mb16">Dùng dữ kiện từ bài đọc để trả lời bằng một hoặc hai câu. Bạn sẽ tự đối chiếu với bài mẫu.</p>
 <textarea id="response" lang="en" maxlength="900" aria-label="Phản hồi ngắn" placeholder="My answer…">${esc(r.response)}</textarea>
 <details class="mt16"><summary class="purple sm">Xem một cách trả lời</summary><p class="mt8 silver" lang="en">${t.model}</p></details>
 <div class="between g12 wrap mt24">${primary('readFinish', 'Hoàn thành', 'Check')}${plain('toPassage', i('BookOpen', 16) + 'Đọc lại', 'muted sm')}</div>`
    $('#response').oninput = (e) => {
      r.response = e.target.value
      save()
    }
  }
}
function readingReport() {
  const t = lesson,
    r = rec(t)
  const again = r.readChoices.length === t.questions.length
  const retryScore = r.readChoices.filter((v, n) => v === t.questions[n][2]).length
  $('#questions').innerHTML =
    `<div class="row g10 gold mb16">${i('Award', 24)}Đã hoàn thành bài đọc</div><h2>Đúng ${r.readAnswers.filter(Boolean).length} / ${t.questions.length} câu lần đầu</h2>
 ${again ? `<p class="mt8 sm">Lượt gần nhất · ${retryScore} / ${t.questions.length} câu đúng</p>` : ''}
 <div class="mt20">${t.questions
   .map(([q, options, right, why, clue, skill], n) => {
     const user = r.readChoices[n]
     const ok = user == null ? r.readAnswers[n] : right === user
     return `<details class="answerHistory"><summary class="sm ${ok ? 'purple' : 'gold'}">${n + 1}. ${skill} · ${ok ? 'Đúng' : 'Xem lại'}</summary><p class="mt8 sm silver" lang="en">${q}</p>${!ok && user != null ? '<p class="sm mt8">Bạn chọn · ' + options[user] + '</p>' : ''}<p class="sm mt8 purple">Đáp án · ${options[right]}</p><blockquote class="clue" lang="en">${clue}</blockquote><p class="sm">${why}</p></details>`
   })
   .join('')}</div>
 <div class="fix mt16"><h3 class="mb8">Bạn viết</h3><p class="prewrap silver" lang="en">${esc(r.response)}</p></div>
 <h3 class="mt16 mb8">Đối chiếu với mẫu</h3><p lang="en">${t.model}</p>
 <div class="row wrap g12 mt20">${link('vocab/r' + t.id, i('Boxes', 19) + 'Học 4 flashcard', 'cta btn lg')}${btn('readAgain', 'Làm lại', 'compact')}</div>
 ${link('reading', 'Các bài đọc khác ' + i('ArrowRight', 17), 'row g8 purple mt20 sm')}`
}
Object.assign(actions, {
  readFilter: (key) => {
    view.filter = key
    $$('.studyFilters .chips button').forEach((b) => {
      const on = b.dataset.do === 'readFilter:' + key
      b.classList.toggle('selected', on)
      b.setAttribute('aria-pressed', on)
    })
    readingList()
  },
  allReads: readingHub,
  toggleGloss: () => {
    view.gloss = !view.gloss
    paintPassage()
    $('#glossSwitch button').focus({ preventScroll: true })
  },
  toQuestions: () => scrollStudy('#questions'),
  toPassage: () => scrollStudy('#passage'),
  showClue: () => $('.evidence')?.scrollIntoView({ block: 'center' }),
  readSelect: (n) => {
    view.choice = +n
    readTask()
    $('#questions [aria-pressed=true]')?.focus({ preventScroll: true })
  },
  readCheck: () => {
    if (view.checked || view.choice == null) return
    const r = rec(lesson)
    view.checked = true
    r.readAnswers[view.q] ??= view.choice === lesson.questions[view.q][2]
    r.readChoices[view.q] = view.choice
    activity()
    save()
    readTask()
    if (innerWidth <= 850) $('#questions .feedback').scrollIntoView({ block: 'center' })
    $('#questions [data-do="readNext"]').focus({ preventScroll: true })
  },
  readNext: () => {
    view.q++
    view.choice = null
    view.checked = false
    readTask()
    scrollStudy('#questions')
  },
  readAgain: () => {
    const r = rec(lesson)
    r.readChoices = []
    r.readingAgain = true
    save()
    view.q = 0
    view.choice = null
    view.checked = false
    view.completed = false
    readTask()
    scrollStudy('#questions')
  },
  readFinish: () => {
    const r = rec(lesson)
    if (wordCount(r.response) < 4) return notify('Hãy viết ít nhất bốn từ trước khi hoàn thành.')
    r.readDone = true
    r.readingAgain = false
    view.completed = true
    activity()
    save()
    readTask()
    scrollStudy('#questions')
  },
})
