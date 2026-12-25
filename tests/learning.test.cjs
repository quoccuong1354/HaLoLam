const test = require('node:test')
const assert = require('node:assert/strict')
const path = require('node:path')
const fs = require('node:fs')
const vm = require('node:vm')
const root = path.join(__dirname, '..')
const files = [
  'audio-data',
  'english',
  'chinese',
  'reading-data',
  'review-data',
  'context-data',
  'long-reads',
  'study-data',
  'learning',
  'listen',
  'review',
]
const src = files.map((f) => fs.readFileSync(path.join(root, 'js', f + '.js'), 'utf8')).join('\n')
const api = vm.runInNewContext(
  src +
    `
;({texts,wordBank,decks,inContext,english,chinese,lessons,readingTexts,transferPrompts,emailModel,nextReview,dateKey,addDays,weekData,normalize,defaultState,defaultRecord,restore,wordCount,analyze,compareDictation,isProbe})`,
  { actions: {}, completeStage: () => {} },
)
const {
  texts,
  wordBank,
  decks,
  inContext,
  english,
  chinese,
  lessons,
  readingTexts,
  transferPrompts,
  emailModel,
  nextReview,
  dateKey,
  addDays,
  weekData,
  normalize,
  defaultState,
  defaultRecord,
  restore,
  wordCount,
  analyze,
  compareDictation,
  isProbe,
} = api
function question([text, opts, answer, explanation]) {
  assert(text && explanation)
  assert.equal(opts.length, 3)
  assert.equal(new Set(opts).size, 3)
  assert(Number.isInteger(answer) && opts[answer])
}
test('Bộ bài, đáp án, phương tiện, thời điểm phát và lời thoại khớp nhau', () => {
  assert.equal(english.length, 8)
  assert.equal(chinese.length, 2)
  assert.equal(new Set(lessons.map((l) => l.id)).size, lessons.length)
  for (const l of lessons) {
    const exists = (relative) => assert(fs.statSync(path.join(root, relative)).size > 0, relative)
    exists('assets/images/' + l.art + '.webp')
    l.questions.forEach(question)
    assert.equal(l.cards.length, 4)
    const transfer = transferPrompts[l.id]
    assert.equal(transfer.length, 4)
    l.cards.forEach(([word, meaning, first, second], index) => {
      assert(word && meaning)
      assert.equal(new Set([first, second, transfer[index]]).size, 3)
      for (const sentence of [first, second, transfer[index]]) assert.equal(sentence.split('___').length, 2)
    })
    if (l.lang === 'zh') {
      assert(!l.audio)
      assert.equal(l.words.length, 3)
      assert.equal(l.phrases.length, 3)
      assert.equal(l.questions.length, 3)
      for (const [who, pinyin, han, vi] of l.lines) assert(who && pinyin && han && vi)
      continue
    }
    exists(l.audio.file)
    exists('assets/images/' + l.speaker.toLowerCase() + '.webp')
    if (l.scene) exists('assets/images/' + l.scene + '.webp')
    assert.equal(l.questions.length, 4)
    const lines = l.audio.lines
    assert.equal(lines[0].time, 0)
    for (const [i, seg] of lines.entries()) {
      assert(seg.text)
      assert(seg.time < l.audio.duration)
      if (i > 0) assert(seg.time > lines[i - 1].time)
    }
    for (const k of [l.dictate, ...l.quote, ...l.questions.map((q) => q[4])]) assert(lines[k])
    assert.equal(l.goals.length, 3)
    const t = readingTexts[l.id]
    assert(t.task && t.model && t.body)
    assert.equal(t.questions.length, 2)
    t.questions.forEach(question)
  }
})
test('Thư mẫu B1+ và B2 đúng độ dài và đáp ứng các yêu cầu của từng bài', () => {
  for (const l of english)
    for (const high of [false, true]) {
      const text = emailModel(l, high),
        report = analyze(text, l)
      assert.equal(report.issues.length, 0)
      assert(report.words >= (high ? 120 : 80) && report.words <= (high ? 160 : 100))
      assert(report.topics.every((x) => x.found))
    }
})
test('Ngày địa phương, chuyển tháng, năm nhuận và tuần bắt đầu vào thứ Hai', () => {
  assert.equal(addDays('2024-02-28', 1), '2024-02-29')
  assert.equal(addDays('2026-12-31', 1), '2027-01-01')
  const stats = weekData({ '2026-01-04': 1, '2026-01-05': 2, '2026-01-06': 1 }, new Date(2026, 0, 6, 0, 2))
  assert.equal(stats.streak, 3)
  assert.equal(stats.count, 2)
  assert.equal(stats.week[0], '2026-01-05')
  assert.equal(stats.week[6], '2026-01-11')
  assert.equal(dateKey(new Date(2026, 0, 7, 23, 59)), '2026-01-07')
})
test('Mỗi ngày lên tối đa một bậc, các khoảng cách là 1, 3, 7, 14 và 14 ngày', () => {
  let prior = { step: 0, due: '2026-01-06' }
  for (const [idx, jump] of [1, 3, 7, 14, 14].entries()) {
    const day = prior.due
    const n = nextReview(prior, 'right', day)
    assert.equal(n.due, addDays(day, jump))
    assert.equal(n.step, Math.min(idx + 1, 4))
    assert.equal(nextReview(n, 'right', day), n)
    assert.equal(nextReview(n, 'again', day), n)
    prior = n
  }
})
test('Gợi ý, quên, bỏ qua, luyện trước hạn và kiểm tra riêng sau bảy ngày', () => {
  const prev = { step: 2, due: '2026-01-10' }
  const t = prev.due
  const hint = nextReview(prev, 'hint', t)
  assert.equal(hint.step, 2)
  assert.equal(hint.due, '2026-01-11')
  const forget = nextReview(prev, 'again', t)
  assert.equal(forget.step, 0)
  assert.equal(forget.due, '2026-01-11')
  assert.equal(nextReview(prev, 'skip', t), prev)
  assert.equal(nextReview(prev, 'right', '2026-01-09'), prev)
  assert(isProbe({ probe: dateKey() }))
  assert(!isProbe({ probe: dateKey(), tested: dateKey() }))
  assert(!isProbe({ probe: addDays(dateKey(), 1) }))
})
test('Chép chính tả chấp nhận dấu câu, dấu nháy và chữ hoa, chỉ ra từ bỏ sót', () => {
  assert.equal(normalize("It's the café!"), normalize('IT’S the cafe.'))
  assert.equal(normalize('得'), '得')
  assert.equal(wordCount('I’ll arrive at 9:30.'), 4)
  assert(compareDictation('The room is quiet.', 'The room quiet').includes('>is</mark>'))
  assert(!compareDictation('The room is quiet.', 'The room quiet').includes('>quiet.</mark>'))
  assert(!compareDictation('Hello.', '<b>hi</b>').includes('<b>'))
  const { issues } = analyze('I am agree. I suggest to meet on Monday.', english[0])
  assert.equal(issues.length, 2)
  assert.equal(issues[1].suggestion, 'suggest meeting')
})
test('Nhập bản sao giữ tiến độ, giới hạn độ dài và bỏ qua trường lạ', () => {
  assert.throws(() => restore({}))
  assert.throws(() => restore({ version: 1, records: {}, schedule: {}, days: {} }))
  const saved = defaultState()
  saved.lang = 'de'
  saved.current.zh = 'en1'
  saved.bookmarks = ['zh1', 'unknown']
  saved.records.en2 = {
    ...defaultRecord(),
    readAnswers: [true, false],
    response: 'My answer',
    stage: 1,
    draft: 'hello',
    flagged: [true],
    notes: 'long'.repeat(2000),
  }
  saved.schedule['en2-0'] = { step: 2, due: '2026-02-16', probe: '2026-02-20' }
  saved.schedule['en2-2'] = { step: 2, due: '2026-02-30' }
  saved.unknown = 'drop'
  const restored = restore(saved)
  assert.equal(restored.lang, 'en')
  assert.equal(restored.current.zh, 'zh1')
  assert.equal(restored.bookmarks.join(), 'zh1')
  assert.equal(restored.records.en2.response, 'My answer')
  assert.equal(restored.records.en2.stage, 1)
  assert.equal(restored.records.en2.notes.length, 3500)
  assert.equal(restored.records.en2.flagged[0], true)
  assert.equal(restored.schedule['en2-0'].probe, '2026-02-20')
  assert(!restored.schedule['en2-2'] && !restored.unknown)
})

test('12 bài đọc có căn cứ nguyên văn cho cả 32 câu trắc nghiệm', () => {
  assert.equal(texts.length, 12)
  assert.equal(new Set(texts.map((t) => t.id)).size, 12)
  assert.equal(texts.flatMap((t) => t.questions).length, 32)
  for (const t of texts) {
    assert(['B1+', 'B2'].includes(t.level))
    assert(t.task && t.model && t.source)
    assert(fs.existsSync(path.join(root, 'assets/images/' + t.art + '.webp')))
    assert.equal(t.questions.length, t.linked ? 2 : 4)
    assert(t.linked || wordCount(t.body) > 170)
    for (const q of t.questions) {
      question(q)
      assert(t.body.includes(q[4]), t.id + ' • ' + q[4])
      assert(q[5])
    }
  }
})
test('Mỗi flashcard có ngữ cảnh đúng, nghĩa, cách dùng và câu kiểm tra riêng', () => {
  assert.equal(wordBank.length, 88)
  assert.equal(new Set(wordBank.map((c) => c.id)).size, 88)
  assert.equal(decks.length, 22)
  assert.equal(wordBank.filter((c) => c.article).length, 48)
  for (const c of wordBank) {
    assert(c.word && c.vi && c.note && c.meaning && c.context, c.id)
    assert(c.context.toLowerCase().includes(c.word), c.id)
    if (c.article) assert(c.l.body.includes(c.context), c.id)
    if (c.l.lang === 'zh') assert(c.roman && c.pinyin)
    const sentences = [c.ex1, c.ex2, c.transfer]
    for (const str of sentences) assert.equal(str.split('___').length, 2, c.id)
    assert.equal(new Set(sentences).size, 3, c.id)
    if (c.l.lang === 'en') assert(!sentences.map((str) => inContext(str, c.word)).includes(c.context), c.id)
  }
})
test('Tương thích bản sao cũ và giữ tiến độ, sao đã lưu, câu tự đặt và lịch ôn mới', () => {
  const old = {
    version: 1,
    days: { en: {}, zh: {} },
    records: { en2: { readAnswers: [false, true], readDone: true, response: 'The doors open early.' } },
    schedule: { 'en2-1': { step: 2, due: '2026-01-03' } },
  }
  const recent = restore(old)
  assert.equal(recent.stars.length, 0)
  assert.equal(recent.records.en2.readDone, true)
  assert.equal(recent.records.en2.response, 'The doors open early.')
  assert.equal(recent.schedule['en2-1'].step, 2)
  recent.stars = ['rstory4-1', 'zh1-0', 'fake', 'rstory4-1']
  recent.records.story4 = {
    readAnswers: [true, false, false, true],
    readChoices: [0, 1, 0, 2, 0],
    notes: 'note',
    response: 'My response',
  }
  recent.schedule['rstory4-1'] = { step: 3, due: '2026-01-01', probe: '2026-01-25' }
  recent.examples = { 'rstory4-1': 'example'.repeat(100), fake: 'ignored' }
  recent.current.en = 'story4'
  const result = restore(JSON.parse(JSON.stringify(recent)))
  assert.equal(result.current.en, 'en1')
  assert.equal(result.stars.length, 2)
  assert.equal(result.records.story4.notes, 'note')
  assert.equal(result.records.story4.readAnswers.join(','), 'true,false,false,true')
  assert.equal(result.records.story4.readChoices.join(','), '0,1,0,2')
  assert.equal(result.examples['rstory4-1'].length, 500)
  assert.equal(result.examples.fake, undefined)
  assert.equal(result.schedule['rstory4-1'].step, 3)
})
