// Questions use [prompt, choices, key, explanation, segment]. Cards include a second context.
const english = [
{
title:"A change of plans", art:"london", scene:"cafe", topic:"Giao tiếp",
desc:"Mia muốn dời lịch tập thuyết trình. Bạn cần tìm một khung giờ phù hợp cho cả hai.",
questions:[
["Why has Thursday been ruled out?",["The library is closed all day.","Mia has to stay late at work.","Her partner is away on a trip."],1,"Mia phải làm muộn vào thứ Năm. Người nghe mới là người bận thứ Sáu.",0],
["What does Mia imply about meeting on Saturday morning?",["She wants to cancel because the library is fully booked on Saturday.","She is suggesting another meeting point, but still needs you to confirm the time.","She has already moved the rehearsal to the café and booked a table for nine."],1,"“Could we…?” là một lời đề xuất. Câu cuối yêu cầu bạn xác nhận giờ, chưa có đặt chỗ.",2],
["Which is the latest possible start for a full rehearsal?",["9:00","10:30","10:00"],2,"Mia cần trọn một giờ và phải rời đi muộn nhất lúc 11 giờ. Giờ bắt đầu muộn nhất là 10 giờ.",3],
["What would make them change locations during the session?",["Noise at the café after the library opens.","The lack of a projector in the library.","A delay in the delivery of the slides."],0,"“If it gets noisy” đặt điều kiện. Thư viện bên cạnh là phương án dự phòng sau 10 giờ.",4]],
dictate:1,quote:[2,3],subtitle:"Saturday morning?",
situation:"Your bus arrives at 9:15. It’s a ten-minute walk to the café, and you need an hour to rehearse.",
goals:["Explain why nine won’t work for you.","Suggest a realistic start and finish time.","Check whether Mia agrees to the new plan."],
reply:"Nine might be a little early. My bus gets in at a quarter past nine and I still have to walk to the café. How about starting at half past nine? That gives us a full hour and leaves you thirty minutes before you have to go. Would that work for you?",
writing:"Viết cho Mia để xác nhận lịch tập sáng thứ Bảy. Phân công mang máy tính và slide, rồi đề xuất nơi dự phòng nếu quán ồn.",
subject:"Saturday’s rehearsal at the café",to:"Mia Collins",
checks:[["Giờ tập","9[:.]30|half past nine|nine thirty|10[:.]30|ten thirty|9[:.]4[05]"],["Địa điểm","caf[eé]|library|coffee shop"],["Phân công","bring|take|slides|laptop"]],
sample:"Hi Mia,\n\nThanks for being flexible. I suggest meeting outside the café next to the library at 9:30 on Saturday. My bus arrives at 9:15, so I’ll have time to walk there.\n\nWe can rehearse until 10:30. That gives you half an hour before you need to leave. I’ll bring the slides and a printed copy of our notes. Could you bring your laptop?\n\nIf the café is too noisy, we can move to the library at ten. Does that work for you?\n\nSee you soon,\nLam",
cards:[
["make it","đến được, tham dự được","I’m working late, so I can’t ___ to dinner.","Will you be able to ___ to the workshop?"],
["by eleven","muộn nhất lúc mười một giờ","I must leave ___ to catch the 11:15 train.","Please hand in your draft ___, before our 11:15 call."],
["how about","hay là, bạn thấy sao nếu","___ meeting outside the library?","___ taking a later train instead?"],
["next door","ngay bên cạnh","We left the noisy café and moved ___.","The office is closed but the shop ___ is open."]]
},
{
title:"The hidden entrance",art:"gallery",topic:"Du lịch",desc:"Sơ đồ trên vé triển lãm đã cũ. Hãy chỉ đường cho một người bạn cần tránh cầu thang.",
questions:[
["What has made the printed map unreliable?",["The gallery has moved.","The station has two exits.","One entrance is temporarily shut."],2,"Lối chính đang sửa đến thứ Sáu. Phòng triển lãm vẫn ở vị trí cũ.",1],
["When should you turn left?",["At the park, after passing the bank.","Outside the station, before the bank.","At the bank, just before the park."],0,"Đi qua ngân hàng trước. Công viên mới là mốc rẽ trái.",2],
["You’re facing the bakery. Where is the side entrance?",["Inside the bakery.","Across the street from the bakery.","Behind the station."],1,"“Opposite” chỉ vị trí đối diện. “Beyond” mô tả vị trí so với trạm xe buýt.",3],
["Which entrance would Ben recommend to someone with a heavy suitcase?",["The one opposite the bakery.","The one shown on the ticket.","The glass doors on River Street."],2,"Lối bên có cầu thang. Cửa kính ở River Street mới là lối không có bậc.",4]],
dictate:2,quote:[3,4],subtitle:"Which way in?",
situation:"Your friend has a suitcase and is standing by the bakery. Ben is already inside. Leave a clear voice message.",
goals:["Warn your friend about the stairs.","Recommend the accessible entrance.","Say where you will ask Ben to meet you."],
reply:"Don’t go through the side entrance opposite the bakery. You’d have to carry your suitcase up a flight of stairs. Look for the glass doors on River Street instead. I’ll ask Ben to meet us just inside those doors. Let me know when you get there.",
to:"Visitors",subject:"Getting to the exhibition",writing:"Gửi hướng dẫn cho nhóm khách đi từ nhà ga. Giải thích vì sao không nên xem sơ đồ trên vé, mô tả đường đi và chỉ lối không có bậc.",
checks:[["Lối đóng","closed|repair|entrance|ticket"],["Mốc rẽ","left|park|bank"],["Lối thuận tiện","step-free|river street|glass doors|stairs"]],
sample:"Hi everyone,\n\nThe map on your ticket is out of date because the main entrance is closed for repairs. Leave the station, walk past the bank and take a left at the park. The side entrance is just beyond the bus stop, opposite the bakery.\n\nThere are stairs at that entrance. If you need step-free access, please use the glass doors on River Street instead. Ben will meet us inside. Drop me a message if you have any trouble finding the gallery.\n\nSee you there,\nLam",
cards:[["walk past","đi ngang qua","___ the bank before you turn.","___ the station and keep going until you see a bridge."],["opposite","đối diện","The entrance is ___ the bakery, across the street.","Our windows face the park directly ___ the hotel."],["step-free","không có bậc thang","This route has a ramp for ___ access.","The lift provides a ___ route to the platform."],["get lost","bị lạc đường","Call me if you ___.","Take a map so you don’t ___ in the old town."]]
},
{
title:"A missed boat",art:"boats",topic:"Du lịch",
desc:"Một chuyến tàu bị lỡ lại mở ra trải nghiệm đáng nhớ. Kể lại câu chuyện từ góc nhìn khác.",
questions:[
["What had already happened when the travellers reached the harbour?",["Their boat had left.","Their tour had been refunded.","The artist had closed her studio."],0,"Quá khứ hoàn thành “had gone” cho biết tàu rời đi trước lúc họ tới.",1],
["How does Mia’s attitude change?",["From relief to embarrassment.","From curiosity to frustration.","From disappointment to gratitude."],2,"Ban đầu Mia nghĩ đã phí cả ngày. Sau đó cô gọi buổi làm tranh là phần hay nhất.",2],
["What did they actually make?",["Photos of the boats.","Prints showing the coastline.","Tickets for a later sailing."],1,"Họ làm tranh in về bờ biển thay vì chỉ chụp ảnh.",3],
["Why does Mia want to leave an afternoon free next time?",["She wants to allow room for surprises.","She expects another delay at the harbour.","She plans to work at the studio."],0,"Câu điều kiện trái thực tế cho thấy cô trân trọng cơ hội tình cờ.",4]],
dictate:0,quote:[4,5],subtitle:"An unexpected afternoon",
situation:"You were the artist who welcomed the travellers. Tell a friend about the afternoon from your perspective.",
goals:["Describe what had happened before you met.","Explain what you did together.","Reflect on how the delay changed the day."],
reply:"When I saw them at the harbour, their boat had already left. They looked disappointed, so I invited them into my studio. We used blue ink to make prints of the coastline. If they’d arrived on time, we might never have met. It was a lovely surprise for all of us.",
to:"Mia Collins",subject:"A detour worth taking",writing:"Kể về một kế hoạch cuối tuần bị gián đoạn, điều bất ngờ xảy ra sau đó và việc bạn sẽ làm khác đi lần tới.",
checks:[["Bối cảnh","weekend|saturday|sunday|trip|last"],["Diễn biến","then|but|instead|ended up|suddenly"],["Suy ngẫm","next time|if |would|learned|learnt"]],
sample:"Hi Mia,\n\nYour story reminded me of my trip last Sunday. I had planned to visit a castle, but the bus broke down outside a tiny village. At first I was annoyed. Then a woman at the bus stop recommended a nearby market.\n\nI ended up learning how to make bread with a local family. If the bus had arrived on time, I would have missed that experience. Next time I travel, I’ll leave some room for a change of plan.\n\nTake care,\nLam",
cards:[["by the time","vào lúc, tính đến khi","___ we arrived, the boat had left.","___ I got home, the rain had stopped."],["ended up","rốt cuộc lại","We ___ making prints instead.","We missed our train and ___ sharing a taxi."],["instead of","thay vì","We made prints ___ taking photos.","Try walking ___ driving to the shop."],["turned out","diễn ra, hóa ra","The trip ___ better than expected.","The quiet café ___ to be a great place to work."]]
},
{
title:"The wrong delivery",art:"headphones",topic:"Công việc",
desc:"Một kiện hàng giao nhầm, hai hạn chót và một khách hàng cần câu trả lời rõ ràng.",
questions:[
["What did Ben actually receive?",["A wireless pair in a damaged box.","A wired pair in a correctly labelled box.","An empty box with the wrong label."],1,"Nhãn bên ngoài khớp đơn, tai nghe bên trong lại có dây.",1],
["Why didn’t Ben report the error immediately?",["He relied on the label.","He was away at a conference.","He had lost the receipt."],0,"Ben chỉ phát hiện khi mở hộp vì nhãn ngoài ghi đúng.",2],
["The earliest replacement arrives on Saturday. What should you offer?",["A later delivery on Monday.","Store credit for a future order.","A refund so Ben can shop locally."],2,"Đổi hàng chỉ phù hợp nếu nhận được chậm nhất vào thứ Sáu.",4],
["What additional expense does Ben want to avoid?",["The cost of a conference ticket.","The postage for sending the wrong item back.","The cost of upgrading his order."],1,"“Prepaid return label” nghĩa là phí gửi trả được thanh toán trước.",5]],
dictate:2,quote:[3,4],subtitle:"Can you put this right?",
situation:"You work in customer support. The earliest replacement would arrive on Saturday. A refund takes two working days.",
goals:["Acknowledge the mix-up and apologise.","Offer a remedy that fits Ben’s deadline.","Explain how to return the item at no cost."],
reply:"I’m sorry we sent you the wrong headphones. As we can’t get a replacement to you by Friday, I can arrange a refund today. It should reach you within two working days. I’ll email you a prepaid label, so you won’t need to pay for the return. Does that suit you?",
to:"Ben Clark",subject:"Your headphone order",writing:"Trả lời Ben với vai trò chăm sóc khách hàng. Hàng đổi chỉ đến vào thứ Bảy. Xin lỗi, nêu phương án hoàn tiền trong hai ngày làm việc và hướng dẫn gửi trả miễn phí.",
checks:[["Xin lỗi","sorry|apologi[sz]e"],["Hoàn tiền","refund|money back"],["Gửi trả","return|prepaid|postage"]],
sample:"Dear Ben,\n\nI’m sorry we sent you wired headphones instead of the wireless pair you ordered. Unfortunately, the earliest replacement would arrive on Saturday, after your deadline. We can issue a full refund today so you can buy another pair locally. Please allow two working days for the money to reach your account.\n\nI’ve attached a prepaid return label. Please put the headphones back in the box and take it to your nearest post office. There is no charge for the return.\n\nKind regards,\nLam",
cards:[["a refund","khoản hoàn tiền","I’d rather have ___ than a replacement.","If the item is faulty, request ___ at the counter."],["prepaid","đã trả phí trước","Please send a ___ return label.","They included a ___ envelope so I wouldn’t need stamps."],["otherwise","nếu không thì","Send it today. ___, I’ll buy one locally.","Leave now. ___, you’ll miss the bus."],["locally","ngay tại địa phương","I’ll buy a pair ___ rather than order online.","This shop sells bread baked ___ by our neighbours."]]
},
{
title:"A place for everyone",art:"books",topic:"Giao tiếp",
desc:"Phòng miễn phí có thật sự là lựa chọn tốt nhất? Cân nhắc chi phí và khả năng tiếp cận.",
questions:[
["What is the condition for using the bookshop room?",["Buying a book each.","Paying a deposit.","Everyone must order a drink."],2,"“Provided” ở đây nghĩa là với điều kiện. Phòng miễn phí nhưng đồ uống thì không.",1],
["Why might a member be unable to use the bookshop room?",["There are too few chairs.","The only way up is a steep staircase.","The shop closes early."],1,"Cầu thang dốc và không có thang máy là rào cản.",2],
["What would each of ten members pay at the centre if they split the fee equally?",["£3, with tea included.","£3 plus the price of tea.","£30 including tea."],0,"30 bảng cho cả buổi đã gồm trà, chia 10 người là 3 bảng mỗi người.",3],
["Which principle seems most important to Mia?",["Minimising total costs at all times.","Making sure everyone can take part.","Supporting a local business."],1,"“Leave anyone out” là bỏ ai đó lại ngoài cuộc. Mia ưu tiên sự tham gia của tất cả mọi người.",5]],
dictate:2,quote:[4,5],subtitle:"The reading group",
situation:"Only six members can attend. One uses a wheelchair. Each has a budget of four pounds. The centre might offer a discount.",
goals:["Compare the two options fairly.","Explain the budget shortfall.","Propose a solution that includes everyone."],
reply:"The bookshop is quiet, but the stairs rule it out. The centre has a ramp, although thirty pounds between six people comes to five pounds each. That’s a pound over budget per person. Let’s ask the centre to reduce the fee to twenty-four pounds, or look for another accessible venue.",
to:"Community Centre",subject:"A request from our reading group",
writing:"Xin giảm phí thuê phòng xuống £24 cho sáu người, giải thích lý do cần lối dốc và hỏi về một khung giờ khác nếu cần.",
checks:[["Ngân sách","24|twenty.four|discount"],["Lối tiếp cận","ramp|wheelchair|access"],["Khung giờ khác","time|another|alternative|slot|evening"]],
sample:"Dear Community Centre team,\n\nOur reading group would like to book a room for six people next week. One of our members uses a wheelchair, so the ramp at your entrance makes your venue a particularly good choice.\n\nWe can spend four pounds each. Would you consider reducing the fee from thirty pounds to twenty-four for a small group? If a discount is only available at a quieter time, we would be happy to meet on another evening. Could you let us know which slots are available?\n\nBest wishes,\nLam",
cards:[["provided","miễn là, với điều kiện","The room is free ___ everyone buys a drink.","You can borrow my bike ___ you return it today."],["including","bao gồm cả","It costs £30, ___ tea.","The total is £60, ___ delivery."],["leave anyone out","bỏ sót ai đó","We don’t want to ___ of the group.","Check the invitation list so we don’t ___."],["reasonable","hợp lý","The cost per person seems ___.","Three days sounds like a ___ deadline."]]
},
{
title:"One day together",art:"office",topic:"Công việc",
desc:"Đề xuất cách hỗ trợ đồng nghiệp mới mà không làm lịch họp của cả nhóm thêm dày.",
questions:[
["How does Ben feel about remote work?",["He values it for focused work but sees a drawback.","He would abandon it entirely.","He thinks everyone should work online full-time."],0,"Ben viết hiệu quả ở nhà nhưng băn khoăn về việc hỗ trợ người mới.",0],
["What does Ben miss about a shared office?",["Scheduled training sessions.","The chance to write reports in silence.","Being able to ask someone nearby for quick help."],2,"“Just turn around” gợi sự dễ dàng khi cần hỏi một câu ngắn.",2],
["Why is Ben reluctant to accept Mia’s idea?",["Not everyone has a camera.","The team already has too many meetings.","He has already tried it for a month."],1,"“Our calendars are already packed” nghĩa là lịch đã kín.",3],
["What would make Ben’s suggestion a trial rather than a fixed policy?",["It applies only to new staff.","It requires daily attendance.","The team would review it after a month."],2,"Ben muốn thử một ngày mỗi tuần trong một tháng và hỏi ý kiến mọi người sau đó.",4]],
dictate:1,quote:[3,4],subtitle:"A hybrid work trial",
situation:"Two colleagues live far from the office. Support new starters while respecting travel time and keeping meetings to a minimum.",
goals:["Acknowledge a benefit of remote work.","Disagree politely with one suggestion.","Suggest a trial and a way to judge it."],
reply:"I agree that writing at home helps us focus. I’m not sure a daily video call is the best use of our time, though. Could we pair each new starter with a mentor and try a weekly drop-in session for a month? Then we could ask how quickly people got answers.",
writing:"Gửi đề xuất thử nghiệm làm việc kết hợp cho nhóm. Nêu một lợi ích, một rủi ro và cách đo hiệu quả sau một tháng.",subject:"A one-month trial",to:"Project team",
checks:[["Lợi ích","focus|benefit|help|save|writing"],["Rủi ro","but |however|risk|travel|although|concern"],["Đánh giá","survey|feedback|measure|review|ask|month"]],
sample:"Hi team,\n\nWorking from home helps us focus on longer tasks. However, it can be difficult for new colleagues to get quick answers. A daily call would take time away from everyone’s work.\n\nCould we try a weekly office day for one month instead? Colleagues who live far away could join a short online session with a mentor. At the end of the month, I suggest asking new starters how quickly they get help and whether they feel more connected.\n\nBest,\nLam",
cards:[["in fact","thực ra, dùng để nhấn mạnh","I enjoy working from home. ___, I write better there.","It wasn’t expensive. ___, it was free."],["packed","kín lịch, chật kín","My calendar is already ___.","We had nowhere to sit. The train was ___."],["how it went","mọi việc diễn ra thế nào","Let’s try it and ask everyone ___.","Call me after your interview and tell me ___."],["turn around","quay lại","I could just ___ and ask a question.","If you ___, you’ll see the station behind you."]]
},
{
title:"More visitors, more sales?",art:"garden",topic:"Xã hội",
desc:"Tách số liệu khỏi suy đoán trong một cuộc thử nghiệm biến bãi đỗ xe thành khu vườn.",
questions:[
["What did shop owners initially predict?",["The garden would be too expensive.","A loss of parking might deter shoppers.","People would spend more on Sundays."],1,"Chủ cửa hàng e rằng ít chỗ đỗ xe hơn sẽ khiến khách ngại tới.",1],
["What changed during the experiment?",["Visitor numbers rose but sales barely changed.","Both visitor numbers and sales fell.","Sales rose although fewer people visited."],0,"“Foot traffic” là lượng người đi qua hoặc ghé vào, khác với doanh số.",3],
["Why does Mia mention the weather?",["The plants needed more rain.","The shops were only open on sunny days.","It offers another explanation for the rise in visitors."],2,"Thời tiết đẹp có thể thu hút khách, nên chưa chắc khu vườn là nguyên nhân duy nhất.",4],
["What would Mia most likely support?",["Replacing all parking immediately.","Repeating the experiment in a different season.","Giving up the garden project."],1,"Mia muốn thử lại vào mùa thu trước khi thay đổi lâu dài.",5]],
dictate:3,quote:[3,4],subtitle:"A Sunday experiment",
situation:"The council wants a decision today. The garden attracted visitors, but sales were flat. Present a cautious recommendation.",
goals:["Distinguish the two measures.","Give a possible alternative explanation.","Explain what evidence to collect next."],
reply:"More people visited, but they didn’t spend more overall. Good weather could explain the change in foot traffic. Before removing the car park permanently, I’d compare similar Sundays with and without the garden, recording both sales and visitor numbers. That would give us more reliable evidence.",
writing:"Tóm tắt kết quả cho hội đồng. Nêu rõ hai chỉ số, một nguyên nhân khác có thể có và cách thử lại công bằng hơn.",subject:"Sunday garden trial",to:"Town Council",
checks:[["Hai chỉ số","sales|revenue|traffic|visitor"],["Yếu tố khác","weather|sun|rain|season"],["Thử tiếp","trial|again|repeat|compar|autumn"]],
sample:"Dear Council members,\n\nOur Sunday garden trial attracted more visitors to local shops. Sales, however, stayed at roughly the same level. The extra foot traffic is encouraging, but every trial day was sunny. Good weather might explain part of the increase.\n\nI recommend repeating the trial in autumn. We could compare Sundays with similar weather, alternating between a garden and a car park. We should record both sales and visitor numbers before deciding whether to make the change permanent.\n\nKind regards,\nLam",
cards:[["foot traffic","lượng người qua lại","The shops measured ___ by counting visitors.","A new station could increase ___ near our shop."],["stayed","vẫn giữ, không thay đổi","Sales ___ about the same.","Prices ___ low throughout July."],["all the credit","toàn bộ công lao","The garden may not deserve ___.","It was a team effort, so I can’t take ___."],["permanent","lâu dài, cố định","Try it again before making it ___.","The temporary office became our ___ home."]]
},
{
title:"The last-minute switch",art:"hall",topic:"Công việc",
desc:"Diễn giả lỡ chuyến tàu. Hãy cứu buổi hội thảo mà vẫn giữ đủ thời gian cho phần hỏi đáp.",
questions:[
["Which arrangement would leave too little time for the talk?",["Starting online at noon.","Testing the projector before lunch.","Waiting for the speaker to arrive in person."],2,"Từ 14:30 đến 15:00 chỉ có 30 phút, thiếu 10 phút cho bài nói.",2],
["What still needs checking?",["The internet connection.","The projector.","The room booking."],0,"Ben đã kiểm tra máy chiếu. Mạng vẫn cần được thử.",3],
["Why is Ben against postponing the workshop?",["The train will arrive early.","Some guests are making a long journey.","The online speaker charges extra."],1,"Ben cân nhắc những người đã phải đi xa để dự sự kiện.",4],
["When should guests hear about the final plan?",["By noon on Saturday.","At half past two.","Before six this evening."],2,"Hạn thông báo cho khách khác với giờ bắt đầu buổi nói chuyện.",5]],
dictate:5,quote:[1,2],subtitle:"A race against time",
situation:"You have a reliable mobile hotspot and can arrive at 11:15. The audience expects at least fifteen minutes for questions.",
goals:["Rule out one option using the numbers.","Choose a time and schedule the questions.","Offer technical help and a backup plan."],
reply:"If we wait until half past two, we’ll only have thirty minutes. Let’s go online at noon, finish the talk at twelve forty and take questions until twelve fifty-five. I can test the connection at eleven fifteen and bring a mobile hotspot as a backup. Shall I email everyone now?",
writing:"Thông báo thay đổi cho khách. Nêu lý do, giờ bắt đầu trực tuyến tại hội trường, thời lượng hỏi đáp và cách hỗ trợ nếu mạng lỗi.",subject:"Saturday workshop update",to:"Workshop guests",
checks:[["Lý do","train|cancel|delay"],["Hình thức và giờ","online|noon|12|remote"],["Hỏi đáp","question|Q&A|Q and A"]],
sample:"Dear guests,\n\nOur speaker’s train has been cancelled, but Saturday’s workshop will still take place in the main hall. She will join us online at noon. Please arrive ten minutes early so that we can start on time.\n\nThe talk will last forty minutes, followed by fifteen minutes for questions. Our team will test the connection in advance and have a mobile hotspot ready as a backup. If you have difficulty hearing the talk, please let a member of staff know.\n\nBest wishes,\nLam",
cards:[["in person","trực tiếp, có mặt tại chỗ","She can join online or come ___.","After months of emails, we finally met ___."],["put off","hoãn lại","I’d rather not ___ the workshop.","Can we ___ our meeting until next week?"],["half past two","hai giờ rưỡi","She arrives at ___, thirty minutes before three.","The 2:30 train departs at ___."],["let everyone know","báo cho mọi người","Please ___ about the change.","If the venue changes, I’ll ___ immediately."]]
}
].map((lesson,idx)=>({...lesson,idx,id:'en'+(idx+1),lang:'en',speaker:idx%2?'Ben':'Mia',audio:recordings[idx]}))


// B2 extension paragraphs address a second option and the reason to reject it.
const extendedReplies=[
 'Meeting at the library at ten would save us the trouble of changing rooms. However, that would leave no time for delays before you have to go. Starting earlier gives us a chance to run through the opening twice if necessary.',
 'We considered asking everyone to meet outside the side entrance, but that would mean a second walk for anyone with heavy luggage. If you would rather stay together, let’s meet at the glass doors and go through as a group.',
 'I could have taken a taxi to the castle, and for a moment I nearly did. In the end, the fare seemed too high for the little time I would have had there, so I decided to give the market a chance.',
 'We also looked into sending a replacement by express courier. Even with that service, we could not guarantee delivery by Friday. I would prefer to give you the opportunity to choose a suitable pair in a local shop before your conference.',
 'We considered using the room above the bookshop because there is no hire charge. However, the only way in is up a steep staircase. We would much rather adjust our meeting time than choose a place that one of our members cannot enter.',
 'Another possibility would be to set up a permanent chat channel for questions. That would be convenient, but a channel alone is unlikely to help if nobody has time to answer. I would therefore ask a different mentor to cover each session.',
 'Closing the car park every day might give us a larger sample, but weekday shopping habits could be quite different. Limiting the comparison to Sundays would help us separate the effects of the garden from changes in the usual pattern of trade.',
 'We considered moving the talk to the afternoon so that our speaker could attend in person. Unfortunately, the hall is booked by another group from three, which would leave just thirty minutes for a forty-minute talk and no time for your questions.'
]
function emailModel(l,extended=false){
 if(!extended)return l.sample
 const parts=l.sample.split('\n\n')
 parts.splice(parts.length-1,0,extendedReplies[l.idx])
 return parts.join('\n\n')
}
