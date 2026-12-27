// These IDs keep the original read/en1 routes and the original en1-0 review history.
const clues = [
  [
    ['study rooms will be available from ten thirty', 'Suy luận'],
    ['the earliest bus gets you to the café at 9:25', 'Đối chiếu dữ kiện'],
  ],
  [
    ['Visitors using the glass doors on River Street can enter from 8:30', 'Lập kế hoạch'],
    ['These doors are open to everyone', 'Nghĩa trong bài'],
  ],
  [
    ['a school group had cancelled at the last minute', 'Suy luận'],
    ['For once, I was quite happy to pay for a mistake.', 'Thái độ'],
  ],
  [
    ['Once we have that receipt', 'Trình tự'],
    ['You do not need to wait for the original item to reach our warehouse', 'Đối chiếu dữ kiện'],
  ],
  [
    ['the door to the small room is too narrow for some wheelchairs', 'Suy luận'],
    ['We can reduce that to £24 on Saturday mornings', 'Đối chiếu dữ kiện'],
  ],
  [
    ['On other days, mentors have no protected time.', 'Lập luận'],
    ['an online mentor with a free morning would be just as effective', 'Vận dụng'],
  ],
  [
    ['or returned to the same shop twice', 'Đọc số liệu'],
    ['I welcome the extra activity.', 'Thái độ'],
  ],
  [
    ['Reception closes at 11:15 for a staff briefing and reopens at noon.', 'Suy luận'],
    ['which can be delivered before the speaker joins', 'Lập kế hoạch'],
  ],
]
const shortReads = english.map((l) => {
  const t = readingTexts[l.id]
  return {
    ...t,
    idx: l.idx,
    id: l.id,
    lang: 'en',
    art: l.art,
    topic: l.topic,
    level: [2, 5, 6].includes(l.idx) ? 'B2' : 'B1+',
    cards: articleCards[l.id],
    linked: true,
    questions: t.questions.map((q, j) => [...q, ...clues[l.idx][j]]),
  }
})
const texts = [...features, ...shortReads]
const findText = (id) => texts.find((t) => t.id === id)
const readMinutes = (t) => (t.linked ? 6 : 10)

// Keep the 7-day transfer sentence out of all previews, examples and hints.
const chineseSupport = [
  ['shuǐ', 'Wǒ hē shuǐ.', 'Mình uống nước.', '水 là danh từ. Đặt sau động từ 喝 để nói uống nước.'],
  ['chá', 'Nǐ hē chá ma?', 'Bạn uống trà không?', '茶 mang thanh hai. Trong câu hỏi này, 吗 đặt cuối câu.'],
  ['hē', 'Wǒ hē chá.', 'Mình uống trà.', '喝 là động từ, đứng trước đồ uống.'],
  ['ma', 'Nǐ hē shuǐ ma?', 'Bạn uống nước không?', '吗 là trợ từ thanh nhẹ, đặt cuối câu hỏi có hoặc không.'],
  ['jiào', 'Wǒ jiào Lín Ān.', 'Mình tên Lâm An.', 'Đặt tên riêng sau 叫 để giới thiệu tên mình.'],
  [
    'nǐ hǎo',
    'Nǐ hǎo! Wǒ jiào Xiǎo Yǔ.',
    'Xin chào! Mình tên Tiểu Vũ.',
    'Viết nǐ hǎo. Khi nói liền, âm nǐ thường nghe như ní.',
  ],
  ['wǒ', 'Wǒ jiào Lín Ān.', 'Mình tên Lâm An.', '我 dùng để chỉ người đang nói.'],
  ['nǐ', 'Hěn gāoxìng rènshi nǐ!', 'Rất vui được biết bạn!', '你 ở đây chỉ người mà mình vừa làm quen.'],
]
const usageNotes = [
  [
    'Make it to + sự kiện hoặc địa điểm. Can’t make it là cách báo vắng.',
    'By đặt hạn chót, khác với until chỉ hành động kéo dài tới một mốc.',
    'How about + danh từ hoặc V-ing để đưa ra đề xuất.',
    'Next door to + địa điểm khi nói rõ ở cạnh nơi nào.',
  ],
  [
    'Walk past + địa điểm. Tiếp tục đi qua mốc đó.',
    'Opposite + địa điểm, không cần thêm to trong câu này.',
    'Dấu nối ghép hai từ thành tính từ đứng trước danh từ.',
    'Get lost là bị lạc. Khi chỉ đường, dùng if you get lost.',
  ],
  [
    'By the time + quá khứ đơn thường đi với quá khứ hoàn thành ở mệnh đề kia.',
    'End up + V-ing chỉ kết quả thường ngoài dự tính.',
    'Sau instead of, dùng danh từ hoặc V-ing.',
    'Turn out to be diễn tả điều được phát hiện sau đó.',
  ],
  [
    'Ask for a refund để yêu cầu hoàn tiền.',
    'Prepaid đứng trước danh từ như label, card hoặc envelope.',
    'Otherwise có thể mở đầu câu nêu hậu quả nếu không làm điều trước đó.',
    'Locally là trạng từ. Tính từ tương ứng là local.',
  ],
  [
    'Provided (that) + một mệnh đề đặt điều kiện.',
    'Including đi trước người hoặc vật nằm trong tổng số.',
    'Leave someone out nghĩa là không cho ai tham gia hoặc bỏ sót họ.',
    'Reasonable có thể nói về giá, đề xuất hay thời hạn.',
  ],
  [
    'In fact có thể bổ sung dữ kiện mạnh hơn hoặc đính chính một ấn tượng.',
    'A packed schedule là lịch rất kín, còn a packed train là tàu đông chật.',
    'Dùng trật tự câu kể sau tell me, chẳng hạn tell me how it went.',
    'Turn around mô tả động tác quay người hoặc đổi hướng.',
  ],
  [
    'Foot traffic thường là danh từ không đếm được.',
    'Stay + tính từ diễn tả trạng thái tiếp tục giữ nguyên.',
    'Take credit for + việc làm. Give somebody credit là ghi nhận công sức.',
    'Permanent là lâu dài. Từ trái nghĩa temporary chỉ tính tạm thời.',
  ],
  [
    'In person nói về cách gặp mặt. Trước danh từ viết in-person, như an in-person meeting.',
    'Put off + danh từ hoặc V-ing. Có thể nói put it off.',
    'Half past + giờ diễn tả thời điểm sau giờ đó 30 phút.',
    'Let + người + động từ nguyên mẫu. Sau let không dùng to.',
  ],
]
function inContext(sentence, word) {
  const value = /(?:^|[.!?] )___/.test(sentence) ? word[0].toUpperCase() + word.slice(1) : word
  return sentence.replace('___', value)
}
function splitSentences(body) {
  return body.split(/\n\n/).flatMap((p) => p.split(/(?<=[.!?])\s+(?=[A-Z“])/u).map((s) => s.trim()))
}
const lessonDecks = lessons.map((l) => ({
  id: l.id,
  l,
  source: l.lang === 'zh' ? 'Hội thoại' : 'Bài nghe',
  title: l.title,
  lang: l.lang,
  cards: l.cards.map(([word, meaning, ex1, ex2], n) => {
    const [pinyin, roman, translation, note] =
      l.lang === 'zh' ? chineseSupport[l.idx * 4 + n] : ['', '', '', usageNotes[l.idx][n]]
    const [context, vi] = l.lang === 'zh' ? [inContext(ex1, word), translation] : listeningExamples[l.idx][n]
    return {
      id: l.id + '-' + n,
      pack: l.id,
      l,
      word,
      meaning,
      ex1,
      ex2,
      pinyin,
      roman,
      vi,
      note,
      context,
      transfer: transferPrompts[l.id][n],
    }
  }),
}))
// Keep each reference attached to its antecedent, including in fill-in mode.
// Number of preceding sentences + Vietnamese context + optional reading note.
const contextLead = {
 'story1-1':[1,'Tuy nhiên, tờ đơn chẳng liên quan gì đến tiền bạc.','It chỉ tờ đơn (the form).'],
 'story1-2':[1,''],
 'story3-1':[1,'Đội hỗ trợ khách hàng phải trực điện thoại trong lúc những người khác tập trung làm việc.','Them chỉ các thành viên đội hỗ trợ.'],
 'story3-2':[2,'Đổ lỗi cho phần mềm thì dễ. Sửa nó chắc chắn sẽ giúp kết quả khảo sát sau đáng tin cậy hơn.','It ở câu cuối chỉ việc sửa phần mềm.'],
 'story4-0':[1,'Bộ sưu tập bản đồ địa phương có ít lượt mượn nhất và sắp bị chuyển vào kho.','The decision ở đây là quyết định chuyển bản đồ vào kho.'],
 'story4-1':[3,'Độc giả mang bản đồ ra bàn lớn, chụp một hai con phố rồi cất bản đồ đi. Một số người đang tìm hiểu lịch sử ngôi nhà của họ. Một phụ nữ đến mỗi sáng để đối chiếu các tuyến xe buýt cũ cho một dự án ở trường.'],
 'en3-0':[1,'Các bản in vẫn còn ướt khi nữ họa sĩ gói chúng cho chúng tôi.','She chỉ nữ họa sĩ.'],
 'en3-1':[2,'Các bản in vẫn còn ướt khi nữ họa sĩ gói chúng cho chúng tôi. Cô ấy bảo thường đóng xưởng lúc bốn giờ, nhưng một đoàn học sinh đã hủy vào phút chót.','They chỉ đoàn học sinh.'],
 'en3-2':[2,'Tôi gửi ảnh vé cho hãng tàu, hy vọng họ cho chúng tôi dùng vé vào hôm khác. Họ trả lời lịch sự.','They chỉ phía hãng tàu.'],
 'en4-3':[1,'Ngân hàng của bạn có thể mất thêm ba ngày làm việc để tiền hiện trong tài khoản.'],
 'en5-2':[1,'Hội trường lớn có cửa rộng hơn, giá thuê ngày thường là 30 bảng.','That chỉ giá thuê 30 bảng.'],
 'en6-1':[1,'Sau bốn tuần thử nghiệm, nhân viên mới cho biết vào ngày làm tại văn phòng họ thường được hỗ trợ trong mười phút.','They chỉ các nhân viên mới.'],
 'en8-0':[1,'Nữ diễn giả khách mời đã nhận lời tham gia khung giờ trực tuyến.','She chỉ diễn giả khách mời.'],
}
function passageCard(t,n,word,vi,note){
 const [before,prefix,extra]=contextLead[t.id+'-'+n]||[0,'','']
 const sentences=splitSentences(t.body)
 const pos=sentences.findIndex(s=>s.toLowerCase().includes(word))
 return {context:sentences.slice(pos-before,pos+1).join(' '),vi:[prefix,vi].filter(Boolean).join(' '),note:[extra,note].filter(Boolean).join(' ')}
}
const articleDecks = texts.map((t) => ({
  id: 'r' + t.id,
  l: t,
  source: 'Bài đọc',
  title: t.title,
  lang: 'en',
  cards: t.cards.map(([word, meaning, vi, note, ex1, ex2, transfer], n) => ({
    id: 'r' + t.id + '-' + n,
    pack: 'r' + t.id,
    l: t,
    word,
    meaning,
    ex1,
    ex2,
    transfer,
    ...passageCard(t,n,word,vi,note),
    article: true,
  })),
}))
const decks = [...articleDecks, ...lessonDecks]
const findPack = (id) => decks.find((p) => p.id === id)
const wordBank = decks.flatMap((p) => p.cards)
const byCardId = (id) => wordBank.find((c) => c.id === id)
