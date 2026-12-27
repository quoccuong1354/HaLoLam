function enrol(l) {
  const day = dateKey()
  l.cards.forEach((_, n) => {
    state.schedule[l.id + '-' + n] ??= { step: 0, due: day, probe: addDays(day, 7) }
  })
}
function cardList(includeNew = true) {
  return [...lessonDecks, ...articleDecks]
    .filter((p) => p.lang === state.lang)
    .flatMap((p) => p.cards.map((c) => ({ ...c, stat: state.schedule[c.id] })))
    .filter((c) => includeNew || c.stat)
}
function gradeScheduledCard(id, outcome, probe = false) {
  const old = state.schedule[id],
    today = dateKey()
  const scheduled = nextReview(old, outcome, today)
  state.schedule[id] = {
    ...scheduled,
    probe: old?.probe || addDays(today, 7),
    tested: probe ? today : old?.tested || '',
    pass: probe ? outcome === 'right' : old?.pass || false,
  }
}
function isProbe(stat) {
  return stat?.probe && stat.probe <= dateKey() && !stat.tested
}
function dueCards() {
  return cardList(false)
    .filter((c) => c.stat.due <= dateKey() || isProbe(c.stat))
    .sort((a, b) => Number(!!isProbe(b.stat)) - Number(!!isProbe(a.stat)) || a.stat.due.localeCompare(b.stat.due))
}
function savedQuestions() {
  const saved = english
    .flatMap((l) =>
      l.questions.map(([prompt], k) =>
        recordOf(l).flagged[k]
          ? `<div class="flagItems">
 ${link(lessonUrl(l, 0) + '/' + k, '<span class="sm gold">Bài ' + two(l.idx + 1) + ' · Câu ' + (k + 1) + '</span><div lang="en" class="mt8">' + prompt + '</div>')}
 ${plain('unflag:' + l.id + '-' + k, 'Bỏ lưu', 'muted sm')}</div>`
          : '',
      ),
    )
    .join('')
  return saved ? '<section class="panel pad mt24"><h3 class="mb16">Câu nghe đã lưu</h3>' + saved + '</section>' : ''
}
function reviewPage() {
  const learnt = cardList(false),
    due = dueCards()
  main.innerHTML = `<div class="pageTitle between"><h1>Ôn tập</h1>${tag(langs[state.lang])}</div><div class="dashboard reviewGrid"><section class="panel pad reviewBanner"><div class="kicker gold row g10 mb20">${i('Layers3', 21)}Ôn cách quãng</div><h2 class="serif">${due.length ? due.length + ' thẻ đến hạn' : learnt.length ? 'Đã ôn xong hôm nay' : 'Bắt đầu với 4 thẻ'}</h2><p class="mt16 mb24">${due.some((c) => isProbe(c.stat)) ? 'Thử lại trong ngữ cảnh mới sau một tuần. Hãy tự nhớ trước khi mở gợi ý.' : learnt.length && !due.length ? 'Bạn có thể ôn thêm mà không làm thay đổi ngày hẹn.' : 'Thử điền từ còn thiếu. Gợi ý luôn có sẵn nếu bạn cần.'}</p>
 <div class="row g16 wrap">${primary('reviewStart', due.length ? 'Ôn ngay' : learnt.length ? 'Luyện thêm' : 'Học thử')}${link('vocab', 'Học flashcard', 'purple bold')}${btn('scheduleInfo', 'Cách tính lịch', 'clear')}</div></section>
 <section class="panel pad"><h3>Đã đưa vào lịch</h3><div class="row g12 mt16"><div class="serif gold" style="font-size:42px">${learnt.length}</div><div class="muted">/ ${cardList().length} thẻ</div></div><div class="weekfoot"><i style="width:${(learnt.length / cardList().length) * 100}%"></i></div><p class="sm">Hoàn thành phần ${state.lang === 'en' ? 'nghe' : 'đọc'} hoặc chọn một bộ bên dưới để thêm thẻ mới.</p></section></div>
 ${state.lang === 'en' ? savedQuestions() : ''}<h2 class="mt24 mb16">Bộ thẻ theo bài</h2><div class="packs">${[
   ...lessonDecks,
   ...articleDecks,
 ]
   .filter((p) => p.lang === state.lang)
   .map((l) => {
     const cards = learnt.filter((c) => c.pack === l.id)
     const next = cards.map((c) => c.stat.due).sort()[0]
     return `<div class="panel"><div class="between packHead g16"><div class="rel thumb">${art(l.l.art)}</div><div class="grow"><h3>${l.title}</h3><p class="sm">${cards.length} / 4 thẻ đã thêm</p></div>${btn('pack:' + l.id, 'Ôn bộ này', 'compact')}</div>
 <details><summary class="sm silver">${next ? 'Lịch và từ vựng' : 'Xem trước 4 thẻ'}</summary>${l.cards
   .map(({ word, meaning }, n) => {
     const s = state.schedule[l.id + '-' + n]
     return `<div class="between sm g12 cardLine"><span><b class="purple">${word}</b> · ${meaning}</span><span class="tiny muted nowrap">${!s ? 'Mới' : s.due <= dateKey() || isProbe(s) ? 'Đến hạn' : 'Bậc ' + s.step + ' · ' + stamp(!s.tested && s.probe && s.probe < s.due ? s.probe : s.due)}</span></div>`
   })
   .join('')}</details></div>`
   })
   .join('')}</div>`
}
function beginReview(id) {
  let cards = cardList(),
    due = dueCards(),
    studied = cardList(false)
  let queue = id
    ? cards.filter((c) => (id === 'stars' ? state.stars.includes(c.id) : c.pack === id))
    : due.length
      ? due
      : studied.length
        ? shuffle(studied).slice(0, 8)
        : cards.slice(0, 4)
  if (!id && due.length) queue = queue.slice(0, 8)
  view.deck = queue.map((c) => ({
    ...c,
    probe: !!isProbe(c.stat),
    practice: c.stat?.due > dateKey() && !isProbe(c.stat),
  }))
  view.pack = id
  view.startSize = view.deck.length
  view.n = 0
  view.score = 0
  view.helpCount = 0

  openReviewCard()
}
function reviewSentence(c) {
  if (c.probe) return c.transfer
  const later = !!(c.stat?.step % 2) && c.stat?.last !== dateKey()
  return (c.retry ? !later : later) ? c.ex2 : c.ex1
}
function openReviewCard() {
  view.hint = false
  view.checked = false
  const c = view.deck[view.n]
  if (!c) {
    main.innerHTML = `<section class="panel pad reviewBox mid"><div class="center gold mb20">${i('Award', 58)}</div><h1>Hoàn tất lượt ôn</h1><p class="mt16 mb24">Bạn tự nhớ đúng ${view.score}/${view.startSize} thẻ ngay lần đầu. ${view.helpCount} thẻ đã dùng gợi ý.</p><div class="center g16">${dueCards().length ? primary('reviewStart', 'Ôn tiếp ' + dueCards().length + ' thẻ') : ''}${link('vocab', 'Từ vựng', 'purple bold')}${btn('reviewIndex', 'Xem lịch ôn')}${primary('home', 'Về hôm nay')}</div></section>`
    drawHeader()
    return
  }
  const zh = state.lang === 'zh'
  const sentence = reviewSentence(c)
  const attribution = c.word!=='promptly'?'':sentence===c.ex1
    ? '<a class="sm purple" rel="noopener noreferrer" target="_blank" href="https://tatoeba.org/en/sentences/show/2237583">Tatoeba · CK · CC BY 2.0 FR ↗</a>'
    : '<a class="sm purple" rel="noopener noreferrer" target="_blank" href="https://tatoeba.org/en/sentences/show/'+(c.probe?'290929">Tatoeba · CM':'1590805">Tatoeba · TopMan')+' · CC BY 2.0 FR ↗</a>'
  const choices = shuffle(findPack(c.pack).cards.map((t) => t.word))
  view.options = choices
  main.innerHTML = `<div class="crumbs between">${plain('reviewIndex', i('ArrowLeft', 18) + 'Dừng ôn', 'muted sm')}${tag(c.probe ? 'Kiểm tra sau 7 ngày' : c.retry ? 'Thử lại' : c.practice ? 'Luyện thêm' : c.stat ? 'Thẻ đến hạn' : 'Thẻ mới')}</div>
 <section class="panel reviewBox"><div class="between mb16"><span class="row g8 gold kicker">${i('Layers3', 20)}${findPack(c.pack).source} · ${two(c.l.idx + 1)}</span><span class="muted sm">${view.n + 1} / ${view.deck.length}</span></div>
 <h2 class="question mid reviewPrompt" lang="${zh ? 'zh-Hans' : 'en'}">${sentence.replace('___', '<span class="purple">_____</span>')}</h2>
 <p class="mid mb20">${zh ? 'Chọn từ mang nghĩa “' + c.meaning + '”.' : 'Điền cụm từ phù hợp với ngữ cảnh.'}</p>
 ${
   zh
     ? `<div class="row center g12 wrap">${choices.map((v, n) => btn('selectReview:' + n, v, 'han')).join('')}</div>`
     : `<form class="row g12" id="recall"><input id="answer" lang="en" aria-label="Câu trả lời" placeholder="Your answer…" autocomplete="off" spellcheck="false" maxlength="90"><button type="submit" class="cta">Kiểm tra</button></form>`
 }
 ${attribution?`<div class="mid mt16">${attribution}</div>`:''}<div id="evaluation" class="mt20">${plain('hintCard', i('Lightbulb', 18) + 'Gợi ý', 'gold sm')}</div></section>`
  if (!zh) {
    $('#recall').onsubmit = (e) => {
      e.preventDefault()
      gradeReview($('#answer').value)
    }
    $('#answer').focus({ preventScroll: true })
  }
}
function gradeReview(value) {
  if (view.checked) return
  if (!normalize(value)) return notify('Nhập câu trả lời trước.')
  const c = view.deck[view.n],
    today = dateKey()
  const correct = normalize(value) === normalize(c.word)
  const outcome = !correct ? 'again' : view.hint ? 'hint' : 'right'
  view.checked = true
  if (!c.retry) {
    view.score += Number(outcome === 'right')
    view.helpCount += Number(view.hint)
    if (!c.practice) {
      gradeScheduledCard(c.id, outcome, c.probe)
    }
    if (!correct) view.deck.splice(view.n + 3, 0, { ...c, retry: true, probe: false })
  }
  activity()
  save()
  $$('.reviewBox form input,.reviewBox form button,.reviewBox .han').forEach((b) => (b.disabled = true))
  const stat = state.schedule[c.id]
  const next = !stat.tested && stat.probe && stat.probe < stat.due ? stat.probe : stat.due
  const label =
    c.practice || c.retry ? 'Giữ nguyên lịch ôn' : next > today ? 'Ôn lại ngày ' + stamp(next) : 'Đến hạn hôm nay'
  $('#evaluation').innerHTML =
    `<div role="status" class="feedback"><div class="between wrap"><b class="${correct ? 'purple' : 'gold'}">${correct ? (view.hint ? 'Đúng với gợi ý' : 'Chính xác!') : 'Đáp án gợi ý'}</b><span class="tiny muted">${label}</span></div><p class="silver mt8"><strong>${c.word}</strong> ${c.pinyin || ''} · ${c.meaning}</p><p class="sm">${inContext(reviewSentence(c), c.word)}</p></div><div class="between mt20"><span></span>${primary('nextCard', view.n === view.deck.length - 1 ? 'Xem kết quả' : 'Thẻ tiếp')}</div>`
}
Object.assign(actions, {
  unflag: (key) => {
    const [id, j] = key.split('-')
    rec(findLesson(id)).flagged[j] = false
    save()
    reviewPage()
  },
  reviewStart: () => go('review/start'),
  reviewIndex: () => go('review'),
  pack: (id) => go('review/' + id),
  scheduleInfo: () =>
    openModal(
      'Khi nào ôn lại?',
      `<p>Mỗi lần tự nhớ đúng, tăng một bậc. Các khoảng cách lần lượt là 1, 3, 7 và 14 ngày. Chọn “Còn lúng túng” hoặc dùng gợi ý thì giữ bậc và hẹn ngày mai. Nếu quên, thẻ quay về bậc 0 để thử lại trong phiên và vào ngày mai.</p><p class="mt16">Sau 7 ngày có một câu kiểm tra khác ngữ cảnh. Luyện thêm trước hạn không đẩy lùi ngày ôn. Hacubus đối chiếu với cụm từ của bài, nên các cách diễn đạt khác có thể không khớp.</p>
`,
    ),
  hintCard: () => {
    view.hint = true
    const c = view.deck[view.n]
    $('#evaluation').innerHTML =
      '<span class="sm gold">' +
      (state.lang === 'zh'
        ? 'Thử đọc cụm “' + c.ex1.replace('___', c.word) + '”'
        : c.meaning +
          ' · ' +
          c.word
            .split(' ')
            .map((s) => s[0] + '…')
            .join(' ')) +
      '</span>'
  },
  selectReview: (v) => gradeReview(view.options[+v]),
  nextCard: () => {
    view.n++
    openReviewCard()
  },
})
