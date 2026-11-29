/* Đề thi thử đầy đủ số 2 – Part 3: 13 hội thoại × 3 câu = 39 câu (câu 32–70).
   3 hội thoại 3 người (03, 07, 10) · 3 hội thoại kèm bảng (04, 08, 11) · 3 câu hàm ý (05, 09, 12). Độ khó tăng dần, nhỉnh hơn đề số 1. */
TOEIC.full2 = TOEIC.full2 || {};
TOEIC.full2.p3 = [
  { id: "full2-p3-01", p: 3,
    script: [
      ["M", "Welcome to Swiftway Car Rental. How can I help you?"],
      ["W", "Hi, I have a reservation under the name Delgado. A compact car for three days."],
      ["M", "Let me see... Yes, Ms. Delgado. Unfortunately, all of our compact cars were returned late this morning, and none of them has been cleaned yet."],
      ["W", "Oh, I have a meeting with a client across town at eleven. I really can't wait around."],
      ["M", "I understand. I can give you a midsize sedan instead, at no extra charge. It's ready in the lot right now."],
      ["W", "That would be great. Is fuel included?"],
      ["M", "The tank is full. Just bring it back full to avoid a refueling fee. Here's the key. The car is in space fourteen, just past the exit doors."]
    ],
    vi: "Nam: Chào mừng chị đến với Swiftway Car Rental. Tôi có thể giúp gì ạ? – Nữ: Chào anh, tôi có đặt trước dưới tên Delgado. Một xe cỡ nhỏ trong ba ngày. – Nam: Để tôi xem... Vâng, chị Delgado. Rất tiếc là tất cả xe cỡ nhỏ sáng nay đều được trả muộn và chưa chiếc nào được vệ sinh. – Nữ: Ôi, tôi có cuộc gặp khách hàng ở đầu kia thành phố lúc 11 giờ. Tôi thật sự không thể chờ được. – Nam: Tôi hiểu. Tôi có thể đổi cho chị một xe sedan cỡ trung, không tính thêm phí. Xe đã sẵn sàng ở bãi. – Nữ: Vậy thì tuyệt quá. Có bao gồm xăng không? – Nam: Bình xăng đã đầy. Chị chỉ cần trả xe với bình đầy để khỏi bị tính phí đổ xăng. Chìa khóa đây. Xe ở chỗ đỗ số 14, ngay sau cửa ra.",
    qs: [
      { q: "What problem does the man mention?", c: ["A reservation cannot be found", "Some vehicles are not ready to be rented", "A payment was declined", "The office is about to close"], a: 1, e: "“all of our compact cars were returned late this morning, and <b>none of them has been cleaned yet</b>” → <b>một số xe chưa sẵn sàng để cho thuê</b>. Bẫy: anh ấy tìm thấy đặt chỗ của cô ngay (“Yes, Ms. Delgado”).", t: "paraphrase" },
      { q: "What does the man offer to do?", c: ["Refund a deposit", "Provide a larger car for the same price", "Deliver a car to a client's office", "Extend a rental period"], a: 1, e: "“I can give you a <b>midsize sedan</b> instead, <b>at no extra charge</b>” → xe cỡ trung lớn hơn xe cỡ nhỏ, không thêm phí = <b>xe lớn hơn với cùng giá</b>.", t: "nghe-chi-tiet" },
      { q: "What is the woman asked to do?", c: ["Sign a rental agreement", "Show her driver's license", "Return the car with a full tank", "Park in a specific space"], a: 2, e: "“Just <b>bring it back full</b> to avoid a refueling fee” → <b>trả xe với bình xăng đầy</b>. Bẫy: “space fourteen” là chỗ xe đang đỗ, không phải chỗ cô phải đỗ.", t: "nghe-chi-tiet" }
    ] },

  { id: "full2-p3-02", p: 3,
    script: [
      ["W", "Hi, I've been a member here for about a year, but I'm moving to Westfield next month for a new job, so I'd like to cancel my membership."],
      ["M", "I'm sorry to hear you're leaving. Actually, we opened a branch in Westfield in September, and your membership is valid at all of our locations."],
      ["W", "Really? I had no idea. Is it about the same size as this one?"],
      ["M", "It's a bit bigger, actually. It has an indoor pool, which we don't have here."],
      ["W", "Then I'll definitely keep my membership. The thing is, I'll be away on business for most of next month."],
      ["M", "In that case, you can freeze your membership for up to sixty days for a ten-dollar fee. You'd just need to fill out this form."],
      ["W", "Perfect. I'll do that right now."]
    ],
    vi: "Nữ: Chào anh, tôi là hội viên ở đây khoảng một năm rồi, nhưng tháng sau tôi chuyển đến Westfield vì công việc mới, nên tôi muốn hủy thẻ hội viên. – Nam: Tiếc quá khi chị phải đi. Thật ra tháng Chín vừa rồi chúng tôi đã mở một chi nhánh ở Westfield, và thẻ của chị dùng được ở tất cả các cơ sở. – Nữ: Thật à? Tôi không hề biết. Ở đó có rộng cỡ chỗ này không? – Nam: Thật ra còn rộng hơn một chút. Ở đó có bể bơi trong nhà, chỗ này thì không có. – Nữ: Vậy tôi nhất định giữ thẻ. Có điều là tôi sẽ đi công tác gần hết tháng sau. – Nam: Trường hợp đó chị có thể tạm ngưng thẻ tối đa 60 ngày với phí 10 đô. Chị chỉ cần điền mẫu đơn này. – Nữ: Tuyệt. Tôi điền ngay đây.",
    qs: [
      { q: "Why did the woman come to the gym?", c: ["To sign up for a class", "To end her membership", "To complain about some equipment", "To ask about a job opening"], a: 1, e: "“I'd like to <b>cancel my membership</b>” → <b>chấm dứt tư cách hội viên</b>. Bẫy: “a new job” là lý do cô chuyển nhà, không phải hỏi việc ở phòng gym.", t: "y-chinh" },
      { q: "What does the man say about the Westfield location?", c: ["It will open next month", "It offers lower membership fees", "It has a swimming facility", "It is close to the woman's new office"], a: 2, e: "“It has an <b>indoor pool</b>” → <b>có bể bơi</b>. Bẫy: chi nhánh đã mở từ tháng Chín, còn “next month” là lúc cô chuyển đi.", t: "paraphrase" },
      { q: "What will the woman most likely do next?", c: ["Pay a cancellation fee", "Complete a form", "Visit another branch", "Reschedule a business trip"], a: 1, e: "Anh ấy nói “You'd just need to <b>fill out this form</b>”, cô đáp “I'll do that right now” → <b>điền mẫu đơn</b>. Bẫy: phí 10 đô là phí tạm ngưng, không phải phí hủy.", t: "suy-luan" }
    ] },

  { id: "full2-p3-03", p: 3,
    script: [
      ["W", "Thanks for coming in early, both of you. As you know, the photography exhibit opens on Saturday, but the frames we ordered won't arrive until Friday afternoon."],
      ["M", "Friday afternoon? That gives us less than a day to hang more than sixty photographs."],
      ["M2", "I could ask a few of our weekend volunteers to come in on Friday evening. Several of them helped install the sculpture exhibit last spring."],
      ["W", "That would help a lot, Daniel. There's another issue, though. The printed guides came back with the wrong opening date on the cover."],
      ["M", "The print shop said they'd reprint them, but not before next Wednesday."],
      ["W", "Then for opening weekend, let's put the exhibit information on a few large signs instead. Marcus, could you design them today?"],
      ["M", "Sure. I'll have drafts on your desk by three."]
    ],
    vi: "Nữ: Cảm ơn hai anh đã đến sớm. Như các anh biết, triển lãm ảnh khai mạc vào thứ Bảy, nhưng khung tranh chúng ta đặt phải đến chiều thứ Sáu mới tới. – Nam: Chiều thứ Sáu à? Vậy là chúng ta còn chưa đến một ngày để treo hơn 60 bức ảnh. – Nam 2: Tôi có thể nhờ vài tình nguyện viên cuối tuần đến vào tối thứ Sáu. Nhiều người trong số họ đã giúp lắp đặt triển lãm điêu khắc mùa xuân năm ngoái. – Nữ: Như vậy sẽ giúp được nhiều đấy, Daniel. Nhưng còn một vấn đề nữa. Tập hướng dẫn in xong lại ghi sai ngày khai mạc ở bìa. – Nam: Xưởng in nói họ sẽ in lại, nhưng phải đến thứ Tư tuần sau. – Nữ: Vậy trong cuối tuần khai mạc, ta đưa thông tin triển lãm lên vài tấm biển lớn thay thế. Marcus, anh thiết kế chúng trong hôm nay được không? – Nam: Được. Tôi sẽ để bản nháp trên bàn chị trước 3 giờ.",
    qs: [
      { q: "What will happen on Saturday?", c: ["Some frames will be delivered", "An exhibition will open to the public", "Volunteers will receive training", "Some guides will be reprinted"], a: 1, e: "“the photography exhibit <b>opens on Saturday</b>” → <b>triển lãm khai mạc</b>. Bẫy: khung tranh đến chiều thứ Sáu; tập hướng dẫn in lại vào thứ Tư.", t: "nghe-chi-tiet" },
      { q: "What does Daniel offer to do?", c: ["Contact a frame supplier", "Arrange for additional workers", "Lead a tour for visitors", "Reorganize a sculpture exhibit"], a: 1, e: "Daniel (người nói thứ ba): “I could <b>ask a few of our weekend volunteers to come in</b> on Friday evening” → <b>sắp xếp thêm người làm</b>. Bẫy: triển lãm điêu khắc là việc năm ngoái.", t: "paraphrase" },
      { q: "Why does the woman ask Marcus to design some signs?", c: ["A sculpture exhibit is ending", "Some printed materials contain an error", "Visitors have had trouble finding the gallery", "A printer is out of order"], a: 1, e: "Tập hướng dẫn ghi “the <b>wrong opening date</b>” và không in lại kịp → cần biển thay thế vì <b>tài liệu in bị sai</b>. Bẫy: xưởng in vẫn hoạt động, chỉ là không kịp.", t: "suy-luan" }
    ] },

  { id: "full2-p3-04", p: 3,
    graphic: "<table><tr><th colspan=\"3\">Cycle Count – Aisle 7</th></tr><tr><th>Bin</th><th>Product</th><th>Expected Units</th></tr><tr><td>C-10</td><td>Wireless mouse</td><td>120</td></tr><tr><td>C-12</td><td>USB keyboard</td><td>80</td></tr><tr><td>C-14</td><td>Laptop stand</td><td>60</td></tr><tr><td>C-16</td><td>Webcam</td><td>45</td></tr></table>",
    script: [
      ["M", "Grace, I'm just finishing the cycle count in aisle seven. Everything matches the system except one bin."],
      ["W", "Which one?"],
      ["M", "The system says there should be forty-five units, but I only counted thirty."],
      ["W", "Hmm. We shipped a large order to Brightline Electronics yesterday. Maybe the picker scanned the items, but the system didn't update."],
      ["M", "That's possible. The handheld scanners in that section have been dropping their network connection all week."],
      ["W", "I'll ask IT to take a look at them today. In the meantime, could you go through yesterday's packing slips for the Brightline order? If fifteen units are listed there, we'll know what happened."],
      ["M", "Sure. They should still be in the shipping office."]
    ],
    vi: "Nam: Grace, tôi sắp kiểm đếm xong dãy kệ số 7. Mọi thứ đều khớp với hệ thống trừ một ô. – Nữ: Ô nào vậy? – Nam: Hệ thống ghi phải có 45 chiếc, nhưng tôi chỉ đếm được 30. – Nữ: Hừm. Hôm qua mình đã gửi một đơn lớn cho Brightline Electronics. Có thể nhân viên lấy hàng đã quét hàng nhưng hệ thống không cập nhật. – Nam: Có thể lắm. Máy quét cầm tay ở khu đó mất kết nối mạng suốt cả tuần nay. – Nữ: Hôm nay tôi sẽ nhờ bộ phận IT kiểm tra. Trong lúc đó, anh xem giúp các phiếu đóng gói hôm qua của đơn Brightline nhé. Nếu trong đó ghi 15 chiếc thì mình sẽ biết chuyện gì đã xảy ra. – Nam: Được. Chúng chắc vẫn còn ở phòng vận chuyển.",
    qs: [
      { q: "Look at the graphic. Which product has a counting discrepancy?", c: ["Wireless mouse", "USB keyboard", "Laptop stand", "Webcam"], a: 3, e: "Anh ấy nói hệ thống ghi “<b>forty-five units</b>” nhưng chỉ đếm được 30 → trong bảng, ô có Expected Units = 45 là C-16 → <b>Webcam</b>.", t: "bieu-do" },
      { q: "What does the man say about the scanners?", c: ["They need new batteries", "They have been losing their connection", "They were recently replaced", "They are being used by another team"], a: 1, e: "“The handheld scanners… have been <b>dropping their network connection</b> all week” → <b>liên tục mất kết nối</b>.", t: "paraphrase" },
      { q: "What does the woman ask the man to do?", c: ["Recount an aisle", "Contact a customer", "Review some shipping documents", "Call the IT department"], a: 2, e: "“could you <b>go through yesterday's packing slips</b>” → phiếu đóng gói = <b>chứng từ giao hàng</b>. Bẫy: chính cô sẽ liên hệ IT (“I'll ask IT”).", t: "nghe-chi-tiet" }
    ] },

  { id: "full2-p3-05", p: 3,
    script: [
      ["W", "Hello, I'm here to pick up a prescription for my father, Robert Hale. His doctor said she'd send it over this morning."],
      ["M", "Let me check... Yes, we received it at ten. But one of the medications is out of stock, and our next shipment isn't due until Thursday."],
      ["W", "Thursday? He's going to run out of what he has at home tomorrow."],
      ["M", "I could give you a three-day supply from another manufacturer. It has the same active ingredient. But I'd need the doctor's approval to make the switch."],
      ["W", "Her office closes at noon on Tuesdays."],
      ["M", "It's only eleven fifteen. I'll call her right now."],
      ["W", "Thank you. Oh, and do you need his insurance card? I only have a picture of it on my phone."],
      ["M", "A picture is fine. Just show it to me when I'm off the phone."]
    ],
    vi: "Nữ: Chào anh, tôi đến lấy thuốc theo đơn cho bố tôi, Robert Hale. Bác sĩ của ông nói sáng nay sẽ gửi đơn sang. – Nam: Để tôi kiểm tra... Vâng, chúng tôi nhận được lúc 10 giờ. Nhưng một loại thuốc đã hết hàng, và lô hàng tiếp theo phải đến thứ Năm mới về. – Nữ: Thứ Năm à? Thuốc ở nhà của ông mai là hết rồi. – Nam: Tôi có thể đưa chị lượng thuốc dùng 3 ngày của một hãng sản xuất khác. Nó có cùng hoạt chất. Nhưng tôi cần bác sĩ đồng ý mới đổi được. – Nữ: Phòng khám của bà ấy đóng cửa lúc 12 giờ trưa các ngày thứ Ba. – Nam: Mới 11 giờ 15 thôi. Tôi sẽ gọi cho bà ấy ngay. – Nữ: Cảm ơn anh. À, anh có cần thẻ bảo hiểm của ông không? Tôi chỉ có ảnh chụp trên điện thoại. – Nam: Ảnh chụp là được. Chị đưa tôi xem khi tôi gọi xong nhé.",
    qs: [
      { q: "Why is the woman at the pharmacy?", c: ["To fill her own prescription", "To collect medicine for a relative", "To make an appointment with a doctor", "To return an incorrect medication"], a: 1, e: "“I'm here to <b>pick up a prescription for my father</b>” → <b>lấy thuốc cho người thân</b>.", t: "paraphrase" },
      { q: "What does the woman imply when she says, “Her office closes at noon on Tuesdays”?", c: ["She would prefer to wait until Thursday", "There is limited time to reach the doctor", "She will go to the doctor's office herself", "She is not sure which doctor to call"], a: 1, e: "Muốn đổi thuốc cần bác sĩ đồng ý, mà phòng khám <b>đóng cửa lúc trưa</b> → <b>không còn nhiều thời gian để liên lạc với bác sĩ</b>; dược sĩ hiểu ý: “It's only eleven fifteen. I'll call her right now.”", t: "y-dinh" },
      { q: "What does the man say he will accept?", c: ["A written note from a doctor", "A photo of an insurance card", "A payment by phone", "A copy of a receipt"], a: 1, e: "Cô chỉ có “a <b>picture</b> of it on my phone”, anh đáp “<b>A picture is fine</b>” → chấp nhận <b>ảnh chụp thẻ bảo hiểm</b>. Bẫy: “phone” xuất hiện nhưng không ai thanh toán qua điện thoại.", t: "nghe-chi-tiet" }
    ] },

  { id: "full2-p3-06", p: 3,
    script: [
      ["M", "Hi, Lena. It's Victor from the Pacific Tech Forum. I'm calling about the lunch order for our conference next Tuesday."],
      ["W", "Hi, Victor. I have you down for two hundred boxed lunches, delivered at twelve thirty."],
      ["M", "Right. Well, registration closed yesterday, and we ended up with about two hundred and forty attendees. Could you increase the order?"],
      ["W", "That shouldn't be a problem, but for changes made less than a week before an event, there's a fifteen percent surcharge on the additional meals."],
      ["M", "Understood. Also, quite a few attendees asked for vegetarian meals. Could thirty of the lunches be vegetarian?"],
      ["W", "Of course. And since the group is larger, would you like us to send an extra server to help hand out the meals? There's no charge for that."],
      ["M", "That would be wonderful. Please send me an updated invoice when you get a chance."]
    ],
    vi: "Nam: Chào Lena. Victor ở Diễn đàn Công nghệ Pacific đây. Tôi gọi về đơn đặt bữa trưa cho hội nghị thứ Ba tuần sau. – Nữ: Chào Victor. Tôi ghi đơn của anh là 200 suất cơm hộp, giao lúc 12 giờ 30. – Nam: Đúng rồi. Chuyện là hôm qua đã đóng đăng ký và cuối cùng có khoảng 240 người tham dự. Chị tăng số suất lên được không? – Nữ: Không vấn đề gì, nhưng với thay đổi trong vòng một tuần trước sự kiện, các suất thêm sẽ bị tính phụ phí 15%. – Nam: Tôi hiểu. Ngoài ra, khá nhiều người tham dự yêu cầu món chay. 30 suất trong đó làm món chay được không? – Nữ: Tất nhiên. Và vì đoàn đông hơn, anh có muốn chúng tôi cử thêm một nhân viên phục vụ để giúp phát suất ăn không? Việc đó không tính phí. – Nam: Thế thì tuyệt quá. Khi nào tiện chị gửi tôi hóa đơn cập nhật nhé.",
    qs: [
      { q: "Who most likely is the woman?", c: ["A conference speaker", "A hotel receptionist", "An employee of a catering company", "A registration coordinator"], a: 2, e: "Cô nắm đơn “two hundred <b>boxed lunches</b>, delivered at twelve thirty”, tính phụ phí suất ăn, cử người phục vụ → <b>nhân viên công ty cung cấp suất ăn</b>. Bẫy: “registration” là việc bên hội nghị của Victor.", t: "suy-luan" },
      { q: "Why does the man want to change the order?", c: ["The conference venue has changed", "More people registered than expected", "The event schedule was shortened", "Some attendees have canceled"], a: 1, e: "“we ended up with about <b>two hundred and forty attendees</b>” (so với 200 suất đã đặt) → <b>số người đăng ký nhiều hơn dự kiến</b>.", t: "paraphrase" },
      { q: "What does the woman offer to do?", c: ["Waive a surcharge", "Deliver the meals earlier", "Send an additional staff member", "Lower the price of vegetarian meals"], a: 2, e: "“would you like us to <b>send an extra server</b>… There's no charge for that” → <b>cử thêm nhân viên</b>. Bẫy: miễn phí là cho người phục vụ, còn phụ phí 15% vẫn tính.", t: "nghe-chi-tiet" }
    ] },

  { id: "full2-p3-07", p: 3,
    script: [
      ["W", "Mr. Okafor, thank you for meeting with us. I'm Helen from Talentbridge Recruiting, and this is my colleague Sandra, who handles our engineering placements."],
      ["M", "Nice to meet you both. As I mentioned on the phone, we need three mechanical engineers for our new plant in Riverton."],
      ["W2", "We've already identified several strong candidates. Most of them, though, currently live in other regions. Would your company be willing to cover relocation costs?"],
      ["M", "We hadn't planned to. How many candidates are we talking about?"],
      ["W2", "Of the eight we'd recommend, six would need to relocate."],
      ["M", "I see. I'll have to discuss that with our finance director. Our budget for this year has already been approved."],
      ["W", "Understood. In the meantime, Sandra can send you the résumés of all eight candidates so you can review their qualifications."],
      ["M", "Please do. If they're as good as you say, that might help me make the case."]
    ],
    vi: "Nữ: Ông Okafor, cảm ơn ông đã gặp chúng tôi. Tôi là Helen từ Talentbridge Recruiting, còn đây là đồng nghiệp của tôi, Sandra, phụ trách tuyển dụng mảng kỹ sư. – Nam: Rất vui được gặp hai chị. Như tôi đã nói qua điện thoại, chúng tôi cần ba kỹ sư cơ khí cho nhà máy mới ở Riverton. – Nữ 2: Chúng tôi đã tìm được vài ứng viên rất tốt. Tuy nhiên, phần lớn họ hiện sống ở các vùng khác. Công ty ông có sẵn sàng chi trả chi phí chuyển chỗ ở không? – Nam: Chúng tôi chưa tính đến chuyện đó. Ta đang nói đến bao nhiêu ứng viên? – Nữ 2: Trong tám người chúng tôi đề xuất, sáu người sẽ phải chuyển chỗ ở. – Nam: Tôi hiểu. Tôi sẽ phải bàn chuyện đó với giám đốc tài chính. Ngân sách năm nay của chúng tôi đã được duyệt rồi. – Nữ: Chúng tôi hiểu. Trong lúc chờ, Sandra có thể gửi ông hồ sơ của cả tám ứng viên để ông xem năng lực của họ. – Nam: Vâng, chị gửi đi. Nếu họ giỏi như các chị nói thì điều đó có thể giúp tôi thuyết phục cấp trên.",
    qs: [
      { q: "What is the purpose of the meeting?", c: ["To discuss filling some job openings", "To plan the opening of a factory", "To review a company's annual budget", "To interview a job candidate"], a: 0, e: "Helen là bên tuyển dụng, ông Okafor nói “we <b>need three mechanical engineers</b>” → cuộc họp bàn việc <b>tuyển người cho các vị trí còn trống</b>. Bẫy: nhà máy mới chỉ là nơi làm việc; ngân sách chỉ được nhắc đến.", t: "y-chinh" },
      { q: "What does Sandra say about most of the candidates?", c: ["They have limited experience", "They live outside the area", "They have accepted other offers", "They expect higher salaries"], a: 1, e: "Sandra (người nói thứ ba): “Most of them… currently <b>live in other regions</b>” → <b>sống ở nơi khác</b>; “six would need to relocate”.", t: "paraphrase" },
      { q: "What will Sandra most likely send to the man?", c: ["An estimate of relocation costs", "Information about some applicants", "A service agreement", "A list of interview dates"], a: 1, e: "“Sandra can send you <b>the résumés of all eight candidates</b>” → hồ sơ = <b>thông tin về các ứng viên</b>. Bẫy: chi phí chuyển chỗ ở chỉ được hỏi, chưa ai lập dự toán.", t: "suy-luan" }
    ] },

  { id: "full2-p3-08", p: 3,
    graphic: "<table><tr><th colspan=\"3\">Business Card Printing</th></tr><tr><th>Quantity</th><th>Standard (5 business days)</th><th>Express (2 business days)</th></tr><tr><td>250</td><td>$40</td><td>$60</td></tr><tr><td>500</td><td>$65</td><td>$95</td></tr><tr><td>1,000</td><td>$110</td><td>$160</td></tr></table>",
    script: [
      ["M", "Hi, I'd like to order business cards for our new sales manager. She starts with us next Monday."],
      ["W", "Sure. How many would you like?"],
      ["M", "Five hundred. Our designer already e-mailed you the file. It should be under the name Fairmont Consulting."],
      ["W", "Yes, I have it here. Hmm, the logo looks a little blurry when I enlarge it. Do you have a higher-resolution version?"],
      ["M", "I'll ask the designer to send one this afternoon."],
      ["W", "Great. Just so you know, with our standard service, the cards wouldn't be ready until next Wednesday."],
      ["M", "That's too late. I'll go with the faster option, then."],
      ["W", "No problem. As soon as the new file comes in, we'll send you a proof to approve before printing."]
    ],
    vi: "Nam: Chào chị, tôi muốn đặt in danh thiếp cho trưởng phòng kinh doanh mới của chúng tôi. Cô ấy bắt đầu làm việc từ thứ Hai tuần sau. – Nữ: Vâng. Anh muốn in bao nhiêu? – Nam: 500 tấm. Nhà thiết kế của chúng tôi đã email tệp cho bên chị rồi, chắc là dưới tên Fairmont Consulting. – Nữ: Vâng, tôi thấy rồi. Hừm, logo hơi mờ khi tôi phóng to. Anh có bản độ phân giải cao hơn không? – Nam: Tôi sẽ nhờ nhà thiết kế gửi trong chiều nay. – Nữ: Tốt quá. Tôi nói trước là với dịch vụ thường thì phải đến thứ Tư tuần sau danh thiếp mới xong. – Nam: Vậy thì muộn quá. Tôi chọn gói nhanh hơn. – Nữ: Không sao. Ngay khi nhận được tệp mới, chúng tôi sẽ gửi anh bản in thử để duyệt trước khi in.",
    qs: [
      { q: "Why does the man need business cards?", c: ["His company has changed its logo", "A new employee is starting work", "He is attending a trade show", "His contact information has changed"], a: 1, e: "“business cards for our <b>new sales manager</b>. She <b>starts with us next Monday</b>” → <b>một nhân viên mới sắp bắt đầu làm việc</b>. Bẫy: logo không đổi, chỉ bị mờ.", t: "paraphrase" },
      { q: "What problem does the woman mention?", c: ["A file was not received", "An image is not clear enough", "A name is misspelled", "A printing machine is broken"], a: 1, e: "“the <b>logo looks a little blurry</b>… Do you have a <b>higher-resolution</b> version?” → <b>hình ảnh chưa đủ rõ</b>. Bẫy: tệp đã nhận được (“Yes, I have it here”).", t: "nghe-chi-tiet" },
      { q: "Look at the graphic. How much will the man most likely pay?", c: ["$65", "$95", "$110", "$160"], a: 1, e: "Anh in <b>500 tấm</b>; gói thường xong thứ Tư tuần sau là quá muộn nên anh chọn “<b>the faster option</b>” = Express → hàng 500, cột Express = <b>$95</b>. Bẫy: $65 là giá gói thường.", t: "bieu-do" }
    ] },

  { id: "full2-p3-09", p: 3,
    script: [
      ["W", "Hi, Mr. Bryce. This is Tanya from GreenEdge Landscaping. I'm calling about the patio and garden project at your house that's scheduled to start on Monday."],
      ["M", "Hi, Tanya. Is everything still on track?"],
      ["W", "Mostly. The stone for the patio has arrived, but heavy rain is forecast for Monday and Tuesday, and we can't lay stone on wet ground."],
      ["M", "Oh. My in-laws are visiting on the twentieth, and I was really hoping the patio would be finished by then."],
      ["W", "We could start with the planting instead. Rain is actually good for new shrubs. Then we'd build the patio Wednesday through Friday."],
      ["M", "And you'd still be done before the twentieth?"],
      ["W", "My crew has built patios twice that size in three days."],
      ["M", "All right, let's do it that way, then. Will you need me to be home on Monday?"],
      ["W", "No, just leave the side gate unlocked so the crew can get into the backyard."]
    ],
    vi: "Nữ: Chào ông Bryce. Tôi là Tanya ở GreenEdge Landscaping. Tôi gọi về dự án sân lát đá và vườn ở nhà ông, dự kiến bắt đầu vào thứ Hai. – Nam: Chào Tanya. Mọi việc vẫn đúng kế hoạch chứ? – Nữ: Gần như vậy. Đá lát sân đã về, nhưng dự báo thứ Hai và thứ Ba mưa to, mà chúng tôi không thể lát đá trên nền đất ướt. – Nam: Ồ. Bố mẹ vợ tôi đến chơi vào ngày 20, tôi rất mong sân lát xong trước lúc đó. – Nữ: Chúng tôi có thể làm phần trồng cây trước. Mưa thực ra lại tốt cho cây bụi mới trồng. Sau đó chúng tôi sẽ làm sân từ thứ Tư đến thứ Sáu. – Nam: Và vẫn xong trước ngày 20 chứ? – Nữ: Đội của tôi từng làm những cái sân rộng gấp đôi thế trong ba ngày. – Nam: Được, vậy cứ làm như thế. Thứ Hai tôi có cần ở nhà không? – Nữ: Không, ông chỉ cần để cổng bên không khóa để đội thợ vào được sân sau.",
    qs: [
      { q: "Why is the woman calling?", c: ["To request a payment", "To propose a change to a work plan", "To recommend some plants", "To report some damaged materials"], a: 1, e: "Vì mưa không lát đá được, cô đề xuất “start with the planting instead… Then we'd build the patio Wednesday through Friday” → <b>đề xuất thay đổi kế hoạch thi công</b>. Bẫy: đá đã về, không bị hỏng.", t: "y-chinh" },
      { q: "What does the woman imply when she says, “My crew has built patios twice that size in three days”?", c: ["Her crew needs more workers", "The patio will be smaller than planned", "She is confident the deadline can be met", "The project will cost more than expected"], a: 2, e: "Ông hỏi “you'd still be done before the twentieth?”; cô đáp đội từng làm sân <b>rộng gấp đôi trong ba ngày</b> → <b>cô tin chắc sẽ kịp hạn</b>; ông đồng ý ngay “let's do it that way”.", t: "y-dinh" },
      { q: "What does the woman ask the man to do?", c: ["Stay home on Monday", "Choose some shrubs", "Make sure the crew can enter the yard", "Move some outdoor furniture"], a: 2, e: "“just <b>leave the side gate unlocked so the crew can get into the backyard</b>” → <b>bảo đảm đội thợ vào được sân</b>. Bẫy: cô nói rõ ông không cần ở nhà (“No”).", t: "paraphrase" }
    ] },

  { id: "full2-p3-10", p: 3,
    script: [
      ["M", "Northstar Insurance, claims department. This is Jason speaking."],
      ["W", "Hello. I'm calling about a claim I filed two weeks ago. A pipe burst under my kitchen sink and damaged the floor. The claim number is CL-8203."],
      ["M", "Thank you, Ms. Brennan. I see our adjuster inspected your home last Thursday, and the claim was approved. But the payment is on hold because we haven't received your contractor's repair estimate."],
      ["W", "Really? The contractor told me he e-mailed it to you last Friday."],
      ["M", "Let me ask my supervisor. Documents sometimes end up in the wrong file. Alan, could you check whether anything came in from Ridgeway Flooring for claim CL-8203?"],
      ["M2", "Let me look... Yes, here it is. It was saved under her policy number instead of the claim number. I'm moving it over now."],
      ["W", "So how soon will I receive the payment?"],
      ["M2", "Once the estimate is in the right file, payment is usually issued within five business days. You'll get an e-mail when it's sent."]
    ],
    vi: "Nam: Bảo hiểm Northstar, phòng bồi thường. Tôi là Jason. – Nữ: Xin chào. Tôi gọi về hồ sơ bồi thường tôi nộp hai tuần trước. Một ống nước dưới bồn rửa bếp bị vỡ và làm hỏng sàn nhà. Số hồ sơ là CL-8203. – Nam: Cảm ơn chị Brennan. Tôi thấy chuyên viên giám định của chúng tôi đã kiểm tra nhà chị thứ Năm tuần trước và hồ sơ đã được duyệt. Nhưng khoản chi trả đang bị tạm giữ vì chúng tôi chưa nhận được bản báo giá sửa chữa của nhà thầu. – Nữ: Thật sao? Nhà thầu bảo tôi đã email cho bên anh từ thứ Sáu tuần trước. – Nam: Để tôi hỏi cấp trên. Tài liệu đôi khi bị lưu nhầm hồ sơ. Alan, anh kiểm tra giúp xem có gì từ Ridgeway Flooring gửi cho hồ sơ CL-8203 không? – Nam 2: Để tôi xem... Có đây. Nó bị lưu theo số hợp đồng bảo hiểm của chị ấy thay vì số hồ sơ bồi thường. Tôi đang chuyển nó sang đây. – Nữ: Vậy bao lâu nữa tôi nhận được tiền? – Nam 2: Khi bản báo giá đã nằm đúng hồ sơ, tiền thường được chi trong vòng 5 ngày làm việc. Chị sẽ nhận được email khi tiền được chuyển.",
    qs: [
      { q: "What caused the damage to the woman's home?", c: ["A severe storm", "A plumbing problem", "An electrical fire", "A construction accident"], a: 1, e: "“<b>A pipe burst</b> under my kitchen sink” → vỡ ống nước = <b>sự cố đường ống nước</b>. Bẫy: “Ridgeway Flooring” là nhà thầu sửa sàn, không phải nguyên nhân.", t: "paraphrase" },
      { q: "What does Alan discover?", c: ["A claim was denied", "A document was filed incorrectly", "An inspection was canceled", "A repair estimate was too high"], a: 1, e: "Alan (người nói thứ ba): “It was <b>saved under her policy number instead of the claim number</b>” → <b>tài liệu bị lưu sai chỗ</b>. Bẫy: hồ sơ đã được duyệt, không bị từ chối.", t: "nghe-chi-tiet" },
      { q: "When will the woman most likely receive her payment?", c: ["Within two business days", "Within five business days", "Within two weeks", "Within thirty days"], a: 1, e: "“payment is usually issued <b>within five business days</b>”. Bẫy: “two weeks” là lúc cô nộp hồ sơ.", t: "nghe-chi-tiet" }
    ] },

  { id: "full2-p3-11", p: 3,
    graphic: "<table><tr><th colspan=\"2\">Riverside Theater – <i>The Lighthouse Keeper</i><br>Saturday, 8:00 P.M.</th></tr><tr><th>Section</th><th>Price per Ticket</th></tr><tr><td>Rear Balcony</td><td>$45</td></tr><tr><td>Front Balcony</td><td>$70</td></tr><tr><td>Orchestra</td><td>$95</td></tr><tr><td>Box Seats</td><td>$120</td></tr></table>",
    script: [
      ["W", "Hi, I'd like four tickets for Saturday evening's performance of The Lighthouse Keeper. We're celebrating my father's retirement."],
      ["M", "Congratulations to him! Unfortunately, the orchestra section is completely sold out for Saturday."],
      ["W", "That's too bad. What about the box seats?"],
      ["M", "There are a few left, but each box holds only two people, and none of the available ones are next to each other."],
      ["W", "We'd really like to sit together. What else do you have?"],
      ["M", "There are seats in both balcony sections. I should mention, though, that the elevator only goes up to the front balcony. The rear balcony is up another flight of stairs."],
      ["W", "My father has a bad knee, so stairs would be difficult for him. We'll take the section the elevator goes to."],
      ["M", "Certainly. And since it's a special occasion, would you like to add our pre-show dinner? The theater café offers a set menu for twenty dollars per person."],
      ["W", "Let me check with my brother first. He may have already booked a restaurant. Can I call you back about that?"]
    ],
    vi: "Nữ: Chào anh, tôi muốn mua bốn vé xem vở The Lighthouse Keeper tối thứ Bảy. Chúng tôi mừng bố tôi nghỉ hưu. – Nam: Xin chúc mừng ông! Rất tiếc là khu ghế Orchestra tối thứ Bảy đã bán hết. – Nữ: Tiếc quá. Còn ghế lô thì sao? – Nam: Còn vài lô, nhưng mỗi lô chỉ có hai chỗ, và các lô còn trống đều không cạnh nhau. – Nữ: Chúng tôi rất muốn ngồi cùng nhau. Anh còn chỗ nào khác không? – Nam: Còn ghế ở cả hai khu ban công. Nhưng tôi phải nói là thang máy chỉ lên đến ban công trước. Ban công sau phải leo thêm một tầng cầu thang. – Nữ: Bố tôi bị đau đầu gối nên leo cầu thang sẽ khó khăn. Chúng tôi lấy khu có thang máy lên. – Nam: Vâng. Nhân dịp đặc biệt, chị có muốn thêm bữa tối trước giờ diễn không? Quán cà phê của nhà hát có thực đơn cố định 20 đô mỗi người. – Nữ: Để tôi hỏi anh trai tôi trước. Có thể anh ấy đã đặt nhà hàng rồi. Tôi gọi lại cho anh về việc đó được không?",
    qs: [
      { q: "Why is the woman buying tickets?", c: ["To reward some employees", "To celebrate a family member's retirement", "To see a friend perform", "To entertain some clients"], a: 1, e: "“We're <b>celebrating my father's retirement</b>” → <b>mừng một người thân nghỉ hưu</b>.", t: "paraphrase" },
      { q: "Look at the graphic. How much will the woman pay per ticket?", c: ["$45", "$70", "$95", "$120"], a: 1, e: "Orchestra hết vé, ghế lô không ngồi cùng được; cô chọn khu có thang máy — “the elevator only goes up to <b>the front balcony</b>” → theo bảng Front Balcony = <b>$70</b>. Bẫy: $45 là ban công sau phải leo cầu thang.", t: "bieu-do" },
      { q: "What will the woman probably do before deciding on the dinner?", c: ["Visit the theater café", "Talk to a relative", "Call a restaurant", "Read some customer reviews"], a: 1, e: "“Let me <b>check with my brother</b> first” → <b>hỏi ý một người thân</b>. Bẫy: “booked a restaurant” là việc anh trai có thể đã làm.", t: "suy-luan" }
    ] },

  { id: "full2-p3-12", p: 3,
    script: [
      ["M", "Ms. Ortiz, I've found two flight options for your sales team's trip to the trade fair in Lisbon. The direct flight costs about forty percent more than the one with a stopover in Madrid."],
      ["W", "How long is the stopover?"],
      ["M", "Almost six hours. Your team would land in Lisbon at around eleven at night."],
      ["W", "The fair opens at eight the next morning, and they're the ones running our booth."],
      ["M", "Good point. I'll book the direct flight, then. Also, the hotel next to the fairgrounds offers a group rate for bookings of ten rooms or more."],
      ["W", "We're only sending seven people. But our marketing department is sending a team to the same fair. I'll find out from their manager how many are going and let you know this afternoon."],
      ["M", "Great. If you're over ten, I can lock in the rate today. It usually sells out a month before the fair."]
    ],
    vi: "Nam: Chị Ortiz, tôi đã tìm được hai phương án bay cho chuyến đi hội chợ thương mại ở Lisbon của nhóm kinh doanh bên chị. Chuyến bay thẳng đắt hơn khoảng 40% so với chuyến quá cảnh ở Madrid. – Nữ: Thời gian quá cảnh bao lâu? – Nam: Gần sáu tiếng. Nhóm của chị sẽ đến Lisbon khoảng 11 giờ đêm. – Nữ: Hội chợ khai mạc lúc 8 giờ sáng hôm sau, mà chính họ là người đứng gian hàng của chúng tôi. – Nam: Chị nói đúng. Vậy tôi sẽ đặt chuyến bay thẳng. Ngoài ra, khách sạn cạnh khu hội chợ có giá đoàn cho đặt từ mười phòng trở lên. – Nữ: Chúng tôi chỉ cử bảy người. Nhưng phòng marketing cũng cử một nhóm đi cùng hội chợ đó. Tôi sẽ hỏi trưởng phòng của họ xem bao nhiêu người đi và báo anh chiều nay. – Nam: Tuyệt. Nếu tổng trên mười người, tôi có thể chốt giá ngay hôm nay. Giá này thường hết chỗ một tháng trước hội chợ.",
    qs: [
      { q: "Who most likely is the man?", c: ["A hotel manager", "A travel agent", "A trade fair organizer", "A marketing director"], a: 1, e: "Anh tìm “two flight options”, đặt vé máy bay và phòng khách sạn cho khách → <b>nhân viên đại lý du lịch</b>. Bẫy: khách sạn và hội chợ chỉ là nơi anh đặt giúp.", t: "suy-luan" },
      { q: "Why does the woman say, “The fair opens at eight the next morning”?", c: ["To request an earlier departure time", "To explain why a cheaper flight is unsuitable", "To suggest that her team skip the opening", "To correct the man's information"], a: 1, e: "Chuyến rẻ hơn đến lúc 11 giờ đêm, mà sáng hôm sau 8 giờ nhóm phải đứng gian hàng → cô ngụ ý <b>chuyến rẻ không phù hợp</b>; anh hiểu ý: “I'll book the direct flight, then.”", t: "y-dinh" },
      { q: "What will the woman most likely do this afternoon?", c: ["Book ten hotel rooms", "Give the man some information from a colleague", "Reduce the size of her team", "Cancel a trip to Madrid"], a: 1, e: "“I'll find out from their manager how many are going and <b>let you know this afternoon</b>” → <b>báo lại thông tin hỏi được từ đồng nghiệp</b>. Bẫy: mới đủ điều kiện 10 phòng thì anh mới chốt; Madrid chỉ là điểm quá cảnh.", t: "suy-luan" }
    ] },

  { id: "full2-p3-13", p: 3,
    script: [
      ["W", "Kevin, did you see the notice from Clearbrook Appliances this morning? They're recalling their K-200 coffee maker because the power switch can overheat."],
      ["M", "I did. We sold quite a few of those during the holiday sale. I've already taken the remaining units off the shelves and moved them to the stockroom."],
      ["W", "Good. The manufacturer wants them shipped back by the end of the month, and they'll cover the shipping costs."],
      ["M", "What should we tell customers who've already bought one?"],
      ["W", "They can bring it to any of our stores for a full refund, even if they don't have a receipt. I'd like a sign at the customer service desk explaining that."],
      ["M", "I'll make one this morning. And since we have e-mail addresses for everyone in our rewards program, shouldn't we contact those customers directly too?"],
      ["W", "That's a great idea. I'll ask the marketing team to send out a message this afternoon."]
    ],
    vi: "Nữ: Kevin, anh đã xem thông báo của Clearbrook Appliances sáng nay chưa? Họ thu hồi máy pha cà phê K-200 vì công tắc nguồn có thể bị quá nhiệt. – Nam: Tôi xem rồi. Mình bán khá nhiều máy đó trong đợt khuyến mãi dịp lễ. Tôi đã gỡ số máy còn lại khỏi kệ và chuyển vào kho. – Nữ: Tốt. Nhà sản xuất muốn chúng ta gửi trả trước cuối tháng, và họ sẽ chịu phí vận chuyển. – Nam: Mình nên nói gì với khách đã mua? – Nữ: Họ có thể mang máy đến bất kỳ cửa hàng nào của mình để được hoàn tiền toàn bộ, kể cả khi không có hóa đơn. Tôi muốn có một tấm biển ở quầy chăm sóc khách hàng giải thích việc đó. – Nam: Sáng nay tôi sẽ làm. Và vì mình có địa chỉ email của mọi người trong chương trình khách hàng thân thiết, chẳng phải mình nên liên hệ trực tiếp với những khách đó nữa sao? – Nữ: Ý hay đấy. Tôi sẽ nhờ nhóm marketing gửi thông báo chiều nay.",
    qs: [
      { q: "Why is a product being recalled?", c: ["It was priced incorrectly", "It was damaged during shipping", "One of its parts could become too hot", "It does not include safety instructions"], a: 2, e: "“the <b>power switch can overheat</b>” → công tắc nguồn = <b>một bộ phận có thể quá nóng</b>. Bẫy: “shipping” chỉ là việc gửi trả hàng.", t: "paraphrase" },
      { q: "According to the woman, what can customers do?", c: ["Exchange the product for a newer model", "Get their money back without a receipt", "Have the product repaired for free", "Receive a discount on a future purchase"], a: 1, e: "“They can bring it… for a <b>full refund, even if they don't have a receipt</b>” → <b>được hoàn tiền dù không có hóa đơn</b>.", t: "nghe-chi-tiet" },
      { q: "What does the man suggest?", c: ["Extending a holiday sale", "Contacting members of a loyalty program", "Shipping the products back right away", "Moving a customer service desk"], a: 1, e: "“since we have e-mail addresses for everyone in our <b>rewards program</b>, shouldn't we <b>contact those customers directly</b>” → <b>liên hệ hội viên chương trình khách hàng thân thiết</b>. Bẫy: hạn gửi trả là cuối tháng, không phải ngay lập tức.", t: "nghe-chi-tiet" }
    ] }
];
