// Each text is a follow-up to the voice message. "questions" use the same pattern as English listening.
const readingTexts = {
 en1:{
  title:'The booking nobody made',source:'Library notice · Saturday',
  body:'From this Saturday, the library will open at ten as usual, but study rooms will be available from ten thirty. The first half hour is reserved for staff to set up the equipment. You may use the desks by the window as soon as the doors open, provided you are working quietly.\n\nAt 8:45, Mia texts you, “I’ve checked the café. They’re testing their sound system from ten to eleven. I haven’t booked a room at the library yet. Would you mind meeting half an hour earlier than we agreed? We could finish before the noise starts.” You agreed to start at 9:30, and the earliest bus gets you to the café at 9:25.',
  questions:[
   ['Why is moving to the library at ten unlikely to solve the problem?',['Its opening hours have been cut.','They cannot rehearse aloud at the desks, and the rooms are not ready.','Mia has made a booking for a different day.'],1,'Thư viện mở lúc 10 giờ nhưng chỉ có bàn yên tĩnh. Phòng tập bắt đầu hoạt động lúc 10 giờ 30.'],
   ['Which response respects your travel time and the library rules?',['“Let’s rehearse at the desks at ten as long as we don’t use a microphone.”','“I’ll be there at nine. Save me a seat.”','“I can start at 9:30. Let’s practise for half an hour, then check our slides silently at the library.”'],2,'Xe đưa bạn đến lúc 9 giờ 25. Tập nói trước 10 giờ rồi xem slide trong im lặng phù hợp với cả hai điều kiện.']
  ],
  task:'Propose a way to get a full hour of speaking practice before eleven.',
  model:'We could rehearse at the café from 9:30 to 10:00 and book a study room from 10:30 to 11:00. We can review the slides quietly in between.'
 },
 en2:{
  title:'The small print on the ticket',source:'Visitor information · Updated Thursday',
  body:'The entrance opposite the bakery will reopen for guided groups at nine on Friday. Independent visitors will be admitted there from ten. The main doors shown on the printed map will remain closed until the safety inspection has been completed. Please check the website before travelling.\n\nTickets list the time of your exhibition, not the time you may enter the building. Allow at least fifteen minutes for the security check. Visitors using the glass doors on River Street can enter from 8:30 and collect an audio guide from the desk inside. These doors are open to everyone, although visitors who need step-free access have priority.',
  questions:[
   ['You are travelling alone for a 9:30 exhibition on Friday. What is the safest plan?',['Reach River Street by 9:15.','Join the queue opposite the bakery at 9:15.','Assume the main doors will open at nine.'],0,'Khách tự đi chưa được qua lối đối diện tiệm bánh trước 10 giờ. River Street mở từ 8 giờ 30 và cần dành ít nhất 15 phút để kiểm tra.'],
   ['What does “have priority” mean here?',['The doors are reserved for a single group.','Some visitors go first, but other people can use the doors too.','Anyone without a guide must wait until ten.'],1,'“Open to everyone” cho biết ai cũng vào được. “Have priority” là được ưu tiên đi trước.']
  ],
  task:'Explain the difference between the two times printed or mentioned in the notice.',
  model:'Your ticket tells you when the exhibition starts. You should arrive at an available entrance at least fifteen minutes earlier to get through security.'
 },
 en3:{
  title:'A postcard from the harbour',source:'Mia’s travel journal · Sunday',
  body:'The prints were still wet when the artist wrapped them for us. She told us she usually closed the studio at four, but a school group had cancelled at the last minute. Had they come, there would have been no space for two unexpected guests.\n\nI sent the boat company a photograph of our tickets, hoping they might let us use them another day. The reply was polite. They could offer a discount on a future trip, though only to passengers who had arrived before the boat left. I put my phone away. For once, I was quite happy to pay for a mistake.',
  questions:[
   ['What made the visit to the studio possible?',['The boat company rearranged the tour.','A school gave the travellers its tickets.','Another booking fell through.'],2,'“Had they come” tương đương “If they had come”. Nhóm trường học hủy nên xưởng mới còn chỗ.'],
   ['What does the final sentence suggest?',['Mia values the unexpected experience despite losing money.','Mia is confident the company will refund her.','Mia plans to avoid the harbour in future.'],0,'Điều kiện giảm giá loại Mia vì cô đến muộn. Cụm “quite happy” cho thấy cô vẫn thấy chuyến đi đáng giá.']
  ],
  task:'Use a third conditional to explain why the travellers met the artist.',
  model:'If the school group had kept its booking, the artist would not have had room for the two travellers.'
 },
 en4:{
  title:'When does the clock start?',source:'Customer support · Returns policy',
  body:'If we send you the wrong item, upload a photograph of the product and its packaging. We will email you a prepaid label within one working day. You do not need to wait for the original item to reach our warehouse before we process your refund.\n\nInstead, send us the receipt the post office gives you when you hand over the parcel. Once we have that receipt, we will issue your refund within two working days. Your bank may take a further three working days to show the money in your account. We cannot speed up this last step.',
  questions:[
   ['Which event starts the two-working-day period?',['The customer uploading a photo.','The company receiving proof of posting.','The warehouse opening the parcel.'],1,'“Once we have that receipt” chỉ rõ mốc bắt đầu. Ảnh dùng để xin nhãn trả hàng.'],
   ['Which promise can a support agent make under this policy?',['The money will appear in your account tomorrow.','The bank will waive its processing time.','We can issue the refund before the parcel arrives at our warehouse.'],2,'Việc phát lệnh hoàn tiền khác với lúc tiền về tài khoản. Công ty không cần chờ kho nhận hàng.']
  ],
  task:'Explain the two deadlines to a customer without promising an exact payment date.',
  model:'We’ll issue the refund within two working days of receiving your receipt. Your bank may need up to three more working days to credit your account.'
 },
 en5:{
  title:'A discount with a condition',source:'Community centre · Reply to the group',
  body:'Thank you for asking about the small meeting room. We can offer the room for £24 on Tuesday if your meeting finishes by 7:30. Tea is included. The front entrance has a ramp, but the door to the small room is too narrow for some wheelchairs. Our volunteer will be happy to measure it for you this afternoon.\n\nThe larger hall has wider doors and costs £30 on weekdays. We can reduce that to £24 on Saturday mornings, provided you bring your own refreshments. Please let us know which date works for everyone before you pay a deposit. Deposits cannot be returned.',
  questions:[
   ['Why might accepting Tuesday immediately be a mistake?',['Access to the room itself still needs checking.','The price excludes drinks.','The main building has no ramp.'],0,'Lối dốc chỉ giúp vào tòa nhà. Chiều rộng cửa phòng nhỏ vẫn cần xác nhận.'],
   ['Six members have £4 each. Which alternative stays within the room budget and offers wider doors?',['The large hall on Tuesday evening.','The large hall on Saturday morning.','The small room after 7:30 on Tuesday.'],1,'Sáu người có £24. Hội trường lớn sáng thứ Bảy vừa đủ ngân sách thuê phòng nếu nhóm tự mang đồ uống.']
  ],
  task:'Write one question you should ask before paying a non-refundable deposit.',
  model:'Could you confirm the exact width of the door and whether the route from the entrance to the room is step-free?'
 },
 en6:{
  title:'What counts as a quick answer?',source:'Internal memo · End of week four',
  body:'Four weeks into the trial, new starters report that they usually get help within ten minutes on office days. On remote days, they still wait an average of forty minutes. The team lead wants to add another office day.\n\nBefore we change the timetable, there is one detail worth noting. On office days, a mentor is assigned to answer questions between nine and twelve. On other days, mentors have no protected time. Three colleagues also reported saving more than an hour of travel on remote days. We have not yet asked whether an online mentor with a free morning would be just as effective.',
  questions:[
   ['Why is it difficult to conclude that the office itself caused faster replies?',['The team did not measure response time.','Only experienced staff work remotely.','Mentors also had dedicated time on office days.'],2,'Hai điều cùng thay đổi là địa điểm và thời gian riêng của người hỗ trợ. Chưa thể tách tác động của từng yếu tố.'],
   ['Which next step would best test the explanation in the last sentence?',['Reserve the same mentoring hours on remote days and compare response times.','Move all training into the office permanently.','Survey only the staff with the shortest journeys.'],0,'Giữ nguyên khung giờ hỗ trợ giúp so sánh tác động của làm từ xa và đến văn phòng.']
  ],
  task:'Politely challenge the proposal for another office day using the available evidence.',
  model:'Before adding a second office day, could we provide the same mentoring hours online? The quicker replies might be due to mentor availability.'
 },
 en7:{
  title:'A promising headline',source:'Local newspaper · Letters to the editor',
  body:'Your headline, “Garden brings shoppers back”, refers to a 20% rise in visits recorded on four Sundays. The figures came from counters at shop entrances. Those counters cannot tell whether one person entered several shops or returned to the same shop twice. The total amount spent across all shops barely changed.\n\nAs someone who runs a small bakery, I welcome the extra activity. But the weekend market also moved to our street in the first week of the trial. If we want to know what the garden contributed, we need a comparison that takes the market into account.',
  questions:[
   ['What is the limitation of the entrance counters?',['They record spending but ignore visits.','They count entries, which may include repeat visits by the same person.','They only work when the market is closed.'],1,'Bộ đếm ghi số lần đi vào. Một người có thể tạo nhiều lượt, nên lượt tăng 20% chưa chắc số người tăng tương ứng.'],
   ['How would you describe the writer’s attitude?',['Supportive of the activity but cautious about its cause.','Convinced the garden damaged every business.','Certain that the newspaper deliberately invented the figures.'],0,'“I welcome” cho thấy thái độ tích cực, còn “But” báo hiệu phản biện về nguyên nhân của thay đổi.']
  ],
  task:'Write a more accurate headline that reports the main figures without implying a cause.',
  model:'Shop visits rise by 20% during garden trial while total spending remains flat.'
 },
 en8:{
  title:'The revised running order',source:'Event coordinator · Friday afternoon',
  body:'The guest speaker has accepted the online slot. She can stay connected for exactly one hour from noon. Her talk takes forty minutes, and we promised the audience at least fifteen minutes for questions. The chair has prepared a ten-minute introduction, which can be delivered before the speaker joins.\n\nThe technician can run a full connection test at 11:20. However, using the hall’s backup connection requires a code from reception. Reception closes at 11:15 for a staff briefing and reopens at noon. The chair has suggested collecting the code after the test, just in case the main connection fails.',
  questions:[
   ['What is risky about the chair’s suggestion?',['The code only works before the test.','The test finishes after the talk.','Reception will be closed between the test and the start of the session.'],2,'Quầy đóng lúc 11 giờ 15, trước buổi thử lúc 11 giờ 20, và chỉ mở lại vào đúng giờ bắt đầu.'],
   ['Which plan leaves five minutes to spare while keeping both promises?',['Start the introduction at noon and finish questions at one.','Finish the introduction by noon, then run the talk and questions until 12:55.','Shorten the talk to thirty minutes and begin at 12:30.'],1,'40 phút thuyết trình và 15 phút hỏi đáp chiếm 55 phút. Phần giới thiệu phải nằm ngoài giờ trực tuyến.']
  ],
  task:'Send the chair a two-sentence update that prevents both scheduling problems.',
  model:'I’ll pick up the backup code before 11:15 so we have it for the test. Could you start the introduction at 11:50 to leave enough time for questions?'
 }
}

