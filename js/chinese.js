// Each stage tests a separate skill. No microphone or audio is required.
const chinese=[
 {title:"你喝茶吗？",desc:"Bạn uống trà không?",topic:"Đồ uống",art:"tea",
 lines:[["A","Nǐ hē chá ma?","你喝茶吗？","Bạn uống trà không?"],["B","Wǒ hē chá. Nǐ ne?","我喝茶。你呢？","Mình uống trà. Còn bạn?"],["A","Wǒ hē shuǐ.","我喝水。","Mình uống nước."]],
 words:[["喝","hē","uống"],["茶","chá","trà"],["水","shuǐ","nước"]],
 questions:[
 ["Ai uống nước?",["Người A","Người B","Cả hai"],0,"Câu cuối của A là 我喝水。Câu đầu chỉ là câu hỏi."],
 ["你呢？dùng để làm gì?",["Từ chối","Hỏi lại người kia","Mời uống nước"],1,"呢 (ne) giúp hỏi lại cùng chủ đề. 你呢？ nghĩa là “Còn bạn?”."],
 ["Từ nào biến 你喝茶 thành câu hỏi có hoặc không?",["你","水","吗"],2,"Đặt 吗 (ma, thanh nhẹ) sau câu kể."] ],
 phrases:[["Bạn uống nước không?",["你","喝","水","吗","？"]],["Mình uống trà.",["我","喝","茶","。"]],["Còn bạn?",["你","呢","？"]]],
 tip:"Trong câu hỏi có hoặc không, đặt 吗 ở cuối câu. Khi đọc, 吗 và 呢 mang thanh nhẹ.",
 cards:[["水","nước","我喝___。","你喝___吗？"],["茶","trà","你喝___吗？","我喝___。你呢？"],["喝","uống","我___茶。","你___水吗？"],["吗","trợ từ nghi vấn","你喝水___？","你喝茶___？"]]},
 {title:"你叫什么名字？",desc:"Bạn tên là gì?",topic:"Chào hỏi",art:"friends",
 lines:[["A","Nǐ hǎo! Wǒ jiào Lín Ān.","你好！我叫林安。","Xin chào! Mình tên Lâm An."],["B","Nǐ hǎo! Wǒ jiào Xiǎo Yǔ.","你好！我叫小雨。","Chào bạn! Mình là Tiểu Vũ."],["A","Hěn gāoxìng rènshi nǐ!","很高兴认识你！","Rất vui được biết bạn!"]],
 words:[["你","nǐ","bạn"],["叫","jiào","tên là"],["我","wǒ","tôi"]],
 questions:[["Người B tên là gì?",["林安","小雨","小安"],1,"Người B nói 我叫小雨。Tên đi sau 叫."],["Câu nào dùng để chào?",["你好！","你呢？","我喝水。"],0,"你好 là lời chào phổ biến. Viết nǐ hǎo, khi đọc liền thường nghe như ní hǎo."],["认识你 nghĩa là gì trong lời chào cuối?",["Tên của bạn","Hẹn gặp lại","Làm quen với bạn"],2,"认识 (rènshi) có nghĩa là quen biết."]],
 phrases:[["Mình tên Lâm An.",["我","叫","林安","。"]],["Bạn tên là gì?",["你","叫","什么","名字","？"]],["Rất vui được biết bạn!",["很","高兴","认识","你","！"]]],
 tip:"Hỏi tên bằng 你叫什么名字？ Câu đã có từ để hỏi 什么 (shénme, gì), nên không thêm 吗.",
 cards:[["叫","tên là","我___林安。","你___什么名字？"],["你好","xin chào","___！我叫小雨。","林安，___！"],["我","tôi","___叫林安。","___叫小雨。"],["你","bạn","很高兴认识___！","___叫什么名字？"]]}
].map((lesson,idx)=>({...lesson,idx,lang:'zh',id:'zh'+(idx+1)}))
const lessons=[...english,...chinese]

