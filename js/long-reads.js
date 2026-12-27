// Longer, standalone texts. A question includes a verbatim clue and a reading skill.
const features = [
  {
    title: 'A seat at the repair table',
    source: 'Saturday magazine · Community',
    topic: 'Đời sống',
    art: 'headphones',
    level: 'B1+',
    body: `I nearly walked out of the repair café when the volunteer at the door asked me to sign a form. I had read that the service was free. The form, however, had nothing to do with money. It simply said I would stay at the table and take part in the repair.

My headphones had been silent on one side for months. I handed them to June, a retired engineer, who promptly handed them back. “Show me what happens when you move the cable,” she said. A few minutes later I was holding a tiny screwdriver. June could have finished the job in five minutes. With me doing most of the work, it took fifty.

By lunchtime, a queue had formed outside. One visitor complained that the volunteers were too slow. I could see his point. Yet when my brother called that evening about his broken speaker, I knew which questions to ask. We managed to fix it over a video call.

The café keeps a record of every object that leaves in working order. My headphones appear on that list. My brother’s speaker, repaired in a kitchen two hundred miles away, does not.`,
    cards: [
      [
        'had nothing to do with',
        'hoàn toàn không liên quan đến',
        'Tuy nhiên, tờ đơn chẳng liên quan gì đến tiền bạc.',
        'Have nothing to do with diễn tả hai việc không liên quan. Had là dạng quá khứ.',
        'The delay ___ the weather. The driver had lost the keys.',
        'Her decision to move ___ her salary. She wanted to live near her family.',
        'The strange noise ___ the engine. A bottle was rolling under my seat.',
      ],
      [
        'take part in',
        'tham gia vào',
        'Tờ đơn chỉ nói tôi sẽ ở lại bàn và tham gia sửa đồ.',
        'Dùng take part in + hoạt động hoặc V-ing.',
        'Over a hundred runners will ___ the race.',
        'Would you like to ___ our school debate?',
        'All residents can ___ choosing the new park design.',
      ],
      [
        'promptly',
        'ngay lập tức',
        'Một bên tai nghe của tôi đã mất tiếng suốt mấy tháng. Tôi đưa chúng cho June, một kỹ sư đã nghỉ hưu. Bà lập tức đưa lại cho tôi.',
        'Cả hai lần, “them” đều thay cho “my headphones” (tai nghe của tôi). “Hand something to someone” là đưa vật gì cho ai. “Hand it back” là đưa lại. “Promptly” cho biết June làm vậy ngay lập tức.',
        'Tom ___ obeyed.',
        'I appreciate your answering my enquiry so ___.',
        'He ___ coped with the situation.',
      ],
      [
        'in working order',
        'trong tình trạng hoạt động tốt',
        'Quán ghi lại mọi món đồ vẫn hoạt động tốt khi rời quán.',
        'Dùng be in working order cho thiết bị hoặc máy móc.',
        'Check that both brakes are ___ before you set off.',
        'After a new battery was fitted, the clock was back ___.',
        'All rented equipment must be returned ___.',
      ],
    ],
    questions: [
      [
        'Why does the writer mention the form?',
        [
          'It limits how much time each repair can take.',
          'It introduces a condition the writer had not expected.',
          'It explains why customers have to pay for parts.',
        ],
        1,
        'Người kể tưởng tờ đơn liên quan đến tiền. Điều kiện thực tế là khách phải cùng sửa đồ.',
        'I would stay at the table and take part in the repair',
        'Mục đích',
      ],
      [
        'What does June achieve by handing the headphones back?',
        [
          'She checks whether the writer owns them.',
          'She shows that the cable cannot be repaired.',
          'She gets the writer to investigate the fault.',
        ],
        2,
        'June yêu cầu người kể di chuyển dây và quan sát hiện tượng, bước đầu tiên để tự tìm lỗi.',
        'Show me what happens when you move the cable',
        'Suy luận',
      ],
      [
        'What does “I could see his point” tell us?',
        [
          'The writer understands why a visitor is frustrated.',
          'The writer can see the visitor from the table.',
          'The writer now prefers to pay a professional.',
        ],
        0,
        'See someone’s point nghĩa là hiểu lý do của người đó, dù chưa hẳn đồng ý hoàn toàn.',
        'One visitor complained that the volunteers were too slow.',
        'Nghĩa trong bài',
      ],
      [
        'What does the final paragraph imply about the café’s records?',
        [
          'They include repairs carried out by video call.',
          'They miss some benefits of teaching customers how to repair things.',
          'They overestimate the number of objects repaired on site.',
        ],
        1,
        'Người kể đã áp dụng kỹ năng cho chiếc loa ở nhà khác. Danh sách tại quán không ghi được tác động lan tỏa này.',
        'My brother’s speaker, repaired in a kitchen two hundred miles away, does not.',
        'Ý chính',
      ],
    ],
    task: 'Recommend one extra measure of the café’s success. Use the writer’s experience as evidence.',
    model:
      'Ask visitors a month later whether they have fixed anything else. The writer helped repair a speaker that never appeared in the café’s records.',
  },
  {
    title: 'The last ferry home',
    source: 'Travel diary · Island life',
    topic: 'Du lịch',
    art: 'boats',
    level: 'B1+',
    body: `On the first morning of my island job, I photographed the ferry timetable and set an alarm for 5:30 every afternoon. The last boat home left at six. It took twelve minutes to walk from the bakery to the harbour, which left a comfortable margin, or so I thought.

At five thirty on Friday, my manager asked whether I could drop off a bag of bread at the clinic on my way. The clinic was two streets from the harbour. I agreed. When I reached the pier at 5:48, the boat was still there, but the gate was locked. A small sign below the timetable said that boarding ended fifteen minutes before departure. My photograph cut off the bottom of the board.

I spent the night in the spare room above the bakery. On Monday I set the alarm for five instead. My manager offered to make the delivery herself, but I kept the bag. The nurse who had taken the bread on Friday had asked if I could bring a loaf without salt next time.

These days I still photograph timetables. I just take a step back first.`,
    cards: [
      [
        'a comfortable margin',
        'một khoảng thời gian dự phòng khá dư dả',
        'Đi bộ từ tiệm bánh ra cảng mất 12 phút nên còn dư khá nhiều thời gian, ít nhất lúc ấy tôi nghĩ vậy.',
        'A margin là phần chênh lệch hoặc dự phòng. Comfortable nhấn mạnh mức đủ rộng để yên tâm.',
        'An extra hour gives us ___ in case of traffic.',
        'They won by ___ of twenty points.',
        'Finishing a day early left us ___ for final checks.',
      ],
      [
        'drop off',
        'ghé giao, mang đến rồi để lại',
        'Lúc 5 giờ 30 thứ Sáu, quản lý hỏi tôi có thể tiện đường mang một túi bánh mì tới phòng khám được không.',
        'Drop off a parcel hoặc drop it off. Với người, cụm này có thể nghĩa là chở đến và cho xuống.',
        'Could you ___ these books at the library on your way home?',
        'I’ll ___ the keys at reception before I leave.',
        'Please ___ your application at the front desk.',
      ],
      [
        'boarding',
        'việc lên tàu',
        'Tấm biển nhỏ bên dưới lịch ghi rằng việc lên tàu kết thúc trước giờ khởi hành 15 phút.',
        'Boarding là quá trình hành khách lên phương tiện, khác với departure là giờ khởi hành.',
        'Please have your passport ready before ___ begins.',
        'The flight is on time and ___ starts at gate six in ten minutes.',
        'The train is still at the platform, but ___ has already ended.',
      ],
      [
        'a loaf',
        'một ổ bánh mì',
        'Y tá nhận bánh vào thứ Sáu đã hỏi lần tới tôi có thể mang một ổ bánh không muối đến không.',
        'Bread thường không đếm được. Dùng a loaf of bread, số nhiều là loaves.',
        'Could you slice ___ of bread for lunch?',
        'I bought ___ of rye bread and some butter.',
        'The baker took ___ out of the oven and put it on the shelf.',
      ],
    ],
    questions: [
      [
        'What does “or so I thought” prepare us for?',
        [
          'The journey will become shorter.',
          'The bakery will close early.',
          'An assumption about the journey will prove wrong.',
        ],
        2,
        'Cụm này báo hiệu niềm tin ban đầu của người kể sắp bị thực tế bác bỏ.',
        'which left a comfortable margin, or so I thought',
        'Giọng điệu',
      ],
      [
        'How late was the writer for the boarding deadline on Friday?',
        ['Three minutes.', 'Twelve minutes.', 'Fifteen minutes.'],
        0,
        'Tàu chạy lúc 18 giờ, cổng đóng lúc 17 giờ 45. Người kể đến 17 giờ 48, trễ ba phút.',
        'boarding ended fifteen minutes before departure',
        'Đối chiếu dữ kiện',
      ],
      [
        'Why does the writer probably keep the bag on Monday?',
        [
          'The manager has refused to help.',
          'The writer wants to follow up on a personal request.',
          'The clinic has moved closer to the harbour.',
        ],
        1,
        'Người kể nhớ lời nhờ về loại bánh không muối, dù quản lý đã đề nghị đi thay.',
        'asked if I could bring a loaf without salt next time',
        'Suy luận',
      ],
      [
        'What does the last sentence mean in practical terms?',
        [
          'The writer now waits for a later ferry.',
          'The writer checks the route on foot each time.',
          'The writer makes sure the whole notice is in the picture.',
        ],
        2,
        'Lùi lại khi chụp giúp lấy đủ phần dưới bảng thông báo, nơi có quy định lên tàu.',
        'My photograph cut off the bottom of the board.',
        'Hàm ý',
      ],
    ],
    task: 'Warn a new colleague about the ferry. Explain why arriving at 5:50 is risky.',
    model:
      'The boat leaves at six, but boarding closes at 5:45. If you arrive at 5:50, you will be five minutes too late even if the boat is still there.',
  },
  {
    title: 'Who gets the quiet hour?',
    source: 'Opinion · Working life',
    topic: 'Công việc',
    art: 'office',
    level: 'B2',
    body: `When our company introduced a daily hour without meetings, I was among its loudest supporters. For the first time in months, I could finish a report without losing my train of thought. At the end of the trial, eighty per cent of those who completed a survey wanted to keep the policy. I was ready to declare it a success.

Then I noticed whose names were missing from the comments. Our customer support team had been asked to cover the phones while the rest of us concentrated. A few of them had tried to fill in the survey. Each time a call came through, the form reset. Eventually, they gave up.

It would be easy to blame the software. Fixing it would certainly make the next survey more reliable. It would do little, however, to give my colleagues the uninterrupted time that I had come to take for granted.

Next month we will try two shorter periods, with half the staff on duty during each. I expect to get less writing done than I did during the trial. If the people answering the phones can finally finish their own work on time, that is a trade-off I am willing to make.`,
    cards: [
      [
        'train of thought',
        'mạch suy nghĩ',
        'Lần đầu sau nhiều tháng, tôi có thể viết xong báo cáo mà không bị đứt mạch suy nghĩ.',
        'Thường dùng lose my train of thought khi bị ngắt lời hoặc mất tập trung.',
        'The ringing phone made me lose my ___.',
        'Let me finish this sentence before I lose my ___.',
        'A long interruption broke her ___ halfway through the lecture.',
      ],
      [
        'fill in',
        'điền thông tin vào',
        'Một vài người trong số họ đã thử điền khảo sát.',
        'Fill in a form thông dụng trong tiếng Anh Anh. Fill out a form cũng tự nhiên.',
        'Please ___ the missing details on this form.',
        'Could you ___ your address in the box below?',
        'Use a black pen to ___ the application form.',
      ],
      [
        'take for granted',
        'coi là điều hiển nhiên',
        'Tuy nhiên, việc đó chẳng giúp ích bao nhiêu để đồng nghiệp có được khoảng thời gian yên tĩnh mà tôi đã quen coi là đương nhiên.',
        'Take something for granted diễn tả thói quen không nhận ra giá trị vì cho rằng điều đó luôn có sẵn.',
        'Clean water is something many of us ___.',
        'A good night’s sleep is a privilege I no longer ___.',
        'Reliable electricity is a service we often ___ until it fails.',
      ],
      [
        'a trade-off',
        'một sự đánh đổi',
        'Nếu những người trực điện thoại cuối cùng có thể xong việc đúng giờ, đó là sự đánh đổi tôi sẵn lòng chấp nhận.',
        'A trade-off between A and B là việc chấp nhận giảm lợi ích này để có lợi ích khác.',
        'Choosing a lighter laptop often involves ___ between weight and battery life.',
        'Fewer seats but more space is ___ we can accept.',
        'There is ___ between getting there quickly and saving fuel.',
      ],
    ],
    questions: [
      [
        'What exactly does the eighty per cent represent?',
        [
          'The share of all employees who benefited.',
          'The share of respondents who favoured keeping the policy.',
          'The share of support staff who completed the survey.',
        ],
        1,
        'Mẫu số là những người hoàn tất khảo sát. Không thể suy rộng trực tiếp ra toàn công ty.',
        'eighty per cent of those who completed a survey',
        'Đọc số liệu',
      ],
      [
        'Why is the problem with the form especially significant?',
        [
          'The people covering the phones were also less able to report their experience.',
          'The form rejected negative comments automatically.',
          'Managers were the only people allowed to submit answers.',
        ],
        0,
        'Chính nhóm chịu thêm trách nhiệm lại dễ bị gián đoạn khi trả lời. Kết quả có nguy cơ thiên lệch.',
        'Each time a call came through, the form reset.',
        'Suy luận',
      ],
      [
        'In paragraph three, what does “It” in “It would do little” refer to?',
        ['Dropping the policy.', 'Answering the phones.', 'Repairing the survey software.'],
        2,
        'Câu trước nói đến sửa phần mềm. Việc này cải thiện khảo sát nhưng không giải quyết phân bổ thời gian.',
        'Fixing it would certainly make the next survey more reliable.',
        'Từ quy chiếu',
      ],
      [
        'What principle best explains the writer’s change of mind?',
        [
          'Every employee must produce the same amount of work.',
          'A smaller personal benefit may be fairer if more colleagues can benefit.',
          'A policy is only worth keeping if every employee supports it.',
        ],
        1,
        'Người viết sẵn lòng viết được ít hơn để đồng nghiệp trực điện thoại cũng có thời gian tập trung.',
        'I expect to get less writing done than I did during the trial.',
        'Lập luận',
      ],
    ],
    task: 'Suggest a fairer way to judge the next trial. Mention both the policy and the survey.',
    model:
      'Compare how often each team finishes work on time. Give everyone a chance to answer a survey that saves unfinished responses.',
  },
  {
    title: 'The shelf that looked empty',
    source: 'Field notes · City library',
    topic: 'Đời sống',
    art: 'books',
    level: 'B2',
    body: `When money for new books was cut, our library began to rank its shelves by the number of loans they generated. The lowest-ranked section, a collection of local maps, was due to be moved into storage. On paper, the decision made sense. Only six maps had been borrowed in a year.

Before signing the order, I asked a colleague to spend a week at the desk near the collection. She noticed a familiar pattern. Visitors carried maps to a large table, photographed a street or two and put them back. Several were tracing the history of their homes. One woman came in every morning to compare old bus routes for a school project. None of these visits left a trace in our lending records.

We moved a box of pencils and some tracing paper to the table. Within a month we had to replace both. A member of the council suggested counting the sheets as proof of demand. I was tempted, until I saw two children using the paper to make planes.

The maps are still downstairs, within easy reach of the table. We now record both loans and brief observations of how the space is used. Neither gives us the full picture. Together, they make it a little harder to empty a shelf by mistake.`,
    cards: [
      [
        'on paper',
        'xét theo số liệu hoặc lý thuyết',
        'Nếu chỉ xét số liệu thì quyết định này có lý.',
        'On paper thường báo hiệu sự khác biệt giữa dự tính và thực tế.',
        'The team looks strong ___, but it has lost every game.',
        'The plan works ___, yet it fails in a busy classroom.',
        'Both routes take an hour ___, but one is often blocked by traffic.',
      ],
      [
        'a trace',
        'một dấu vết',
        'Không lượt ghé thăm nào trong số này để lại dấu vết trong dữ liệu cho mượn.',
        'Leave a trace of something là để lại dấu vết. Without a trace nghĩa là không để lại dấu vết.',
        'The stain disappeared without ___ after a single wash.',
        'There was still ___ of paint on his hands.',
        'The campers left without leaving ___ of their visit.',
      ],
      [
        'proof of demand',
        'bằng chứng về nhu cầu',
        'Một thành viên hội đồng đề nghị đếm số tờ giấy để chứng minh nhu cầu sử dụng.',
        'Proof thường không đếm được trong nghĩa bằng chứng. Demand ở đây là nhu cầu sử dụng.',
        'The waiting list offered clear ___ for evening classes.',
        'Before we open another store, investors want ___ in the area.',
        'The organisers used ticket sales as ___ for a second concert.',
      ],
      [
        'within easy reach',
        'trong tầm với, dễ tiếp cận',
        'Các tấm bản đồ vẫn ở tầng dưới, rất gần chiếc bàn.',
        'Within easy reach of + địa điểm. Cũng dùng với vật dụng ở ngay gần tay.',
        'Keep a bottle of water ___ of your desk.',
        'Our flat is ___ of two train stations.',
        'The tools hang beside the bench, ___ of the mechanic.',
      ],
    ],
    questions: [
      [
        'Why did the library originally plan to store the maps elsewhere?',
        [
          'It assessed their value using a narrow measure of use.',
          'The maps contained outdated information.',
          'Visitors had asked for space for school projects.',
        ],
        0,
        'Ban đầu thư viện xếp hạng theo số lượt mượn về nhà, bỏ qua việc sử dụng tại chỗ.',
        'rank its shelves by the number of loans they generated',
        'Lý do',
      ],
      [
        'Which detail most clearly separates frequency of use from frequency of borrowing?',
        [
          'The library bought fewer books.',
          'The pencils needed replacing.',
          'A visitor compared routes daily without generating a loan.',
        ],
        2,
        'Một người đến mỗi sáng nhưng không để lại bản ghi mượn nào. Đây là ví dụ trực tiếp cho sự khác biệt.',
        'One woman came in every morning to compare old bus routes',
        'Bằng chứng',
      ],
      [
        'Why does the writer mention the paper planes?',
        [
          'To argue that the maps should be kept away from children.',
          'To show that a second measure could also be misleading.',
          'To explain how the library attracted new visitors.',
        ],
        1,
        'Giấy được dùng cho cả việc khác nên đếm số tờ giấy cũng có thể dẫn đến kết luận sai.',
        'two children using the paper to make planes',
        'Mục đích',
      ],
      [
        'What does the last paragraph suggest about the new approach?',
        [
          'It removes the need to count loans.',
          'It guarantees that every decision is correct.',
          'It reduces the risk of error while leaving some uncertainty.',
        ],
        2,
        'Tác giả thừa nhận cả hai cách đều không hoàn hảo. Dùng kết hợp chỉ giảm rủi ro.',
        'Neither gives us the full picture.',
        'Thái độ',
      ],
    ],
    task: 'Explain one limitation of each measure the library considered before settling on its final approach.',
    model:
      'Loan counts miss people who study maps in the library. Paper use can include activities unrelated to maps, such as making planes.',
  },
].map((text, idx) => ({ ...text, idx: idx + 8, id: 'story' + (idx + 1), lang: 'en' }))
