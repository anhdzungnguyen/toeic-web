/* Ngân hàng luyện Part 3 bổ sung (bank-p3b): 28 hội thoại pr3-c01..c28
   lvl 1 ×7 · lvl 2 ×7 · lvl 3 ×6 · lvl 4 ×4 · lvl 5 ×4; 7 hội thoại 3 người, 8 có bảng, 12 câu hàm ý */
TOEIC.addPractice(3, [
  /* ===================== lvl 1 ===================== */
  { id: "pr3-c01", lvl: 1,
    script: [
      ["M", "Hi. My bike has a flat tire. Can you fix it today?"],
      ["W", "Sure. We can replace the tube in about thirty minutes. It costs fifteen dollars."],
      ["M", "Great. Can I wait here?"],
      ["W", "Of course. There's also a coffee shop next door if you'd like something to drink."],
      ["M", "Thanks. Oh, and the brakes make a strange noise. Could you look at them as well?"],
      ["W", "Yes, I'll check them while I change the tube. If they need new pads, I'll ask you before I do any work."],
      ["M", "Perfect. I'll be next door, then."]
    ],
    vi: "Nam: Chào chị. Xe đạp của tôi bị xẹp lốp. Chị sửa giúp trong hôm nay được không? – Nữ: Được ạ. Chúng tôi có thể thay săm trong khoảng ba mươi phút. Giá mười lăm đô. – Nam: Tốt quá. Tôi đợi ở đây được không? – Nữ: Tất nhiên. Ngay bên cạnh cũng có quán cà phê nếu anh muốn uống gì đó. – Nam: Cảm ơn. À, phanh xe kêu lạ lắm. Chị xem giúp luôn được không? – Nữ: Vâng, tôi sẽ kiểm tra trong lúc thay săm. Nếu cần thay má phanh mới, tôi sẽ hỏi anh trước khi làm. – Nam: Tuyệt. Vậy tôi sang quán bên cạnh nhé.",
    qs: [
      { q: "Where does the woman most likely work?", c: ["At a car dealership", "At a bicycle repair shop", "At a coffee shop", "At a sporting goods factory"], a: 1, e: "Anh ấy nói “My <b>bike</b> has a flat tire. Can you fix it today?” và cô ấy thay săm, kiểm tra phanh → <b>tiệm sửa xe đạp</b>. “coffee shop” là quán bên cạnh (bẫy lặp từ).", t: "suy-luan" },
      { q: "What does the man ask the woman to check?", c: ["The lights", "The seat", "The brakes", "The chain"], a: 2, e: "“The <b>brakes</b> make a strange noise. Could you look at them as well?”", t: "nghe-chi-tiet" },
      { q: "What will the man most likely do while he waits?", c: ["Visit a nearby café", "Go back to his office", "Buy a new tire", "Make a phone call"], a: 0, e: "Cô ấy gợi ý “a coffee shop next door”, anh ấy đáp “I'll be <b>next door</b>, then.” → paraphrase: <b>đến quán cà phê gần đó</b>.", t: "paraphrase" }
    ] },
  { id: "pr3-c02", lvl: 1,
    script: [
      ["W", "Good morning. Is this honey from your own farm?"],
      ["M", "Yes, it is. Our bees are about ten miles from here. Would you like to try some?"],
      ["W", "Yes, please. Mmm, it's delicious. I'd like to buy some for my parents."],
      ["M", "We have four sizes. The small jars are popular as gifts."],
      ["W", "Hmm, my parents use a lot of honey. I'll take the largest size."],
      ["M", "Good choice. Do you need a bag?"],
      ["W", "No, thanks. I brought my own."]
    ],
    vi: "Nữ: Chào buổi sáng. Mật ong này là của trang trại nhà anh à? – Nam: Vâng, đúng vậy. Đàn ong của chúng tôi cách đây khoảng mười dặm. Chị có muốn nếm thử không? – Nữ: Có, cảm ơn anh. Ừm, ngon quá. Tôi muốn mua một ít cho bố mẹ. – Nam: Chúng tôi có bốn cỡ. Lọ nhỏ được nhiều người mua làm quà. – Nữ: Hừm, bố mẹ tôi dùng nhiều mật ong lắm. Tôi lấy cỡ lớn nhất. – Nam: Chọn hay đấy. Chị có cần túi không? – Nữ: Không, cảm ơn. Tôi mang túi riêng rồi.",
    graphic: "<table><tr><th>Jar size</th><th>Price</th></tr><tr><td>Small (250 g)</td><td>$6</td></tr><tr><td>Medium (500 g)</td><td>$10</td></tr><tr><td>Large (1 kg)</td><td>$18</td></tr><tr><td>Family (2 kg)</td><td>$32</td></tr></table>",
    qs: [
      { q: "Who most likely is the man?", c: ["A restaurant chef", "A grocery store manager", "A farmer selling his own products", "A gift shop owner"], a: 2, e: "Cô ấy hỏi “Is this honey from <b>your own farm</b>?” – anh đáp “Yes, it is. <b>Our bees</b>…” → <b>nông dân bán sản phẩm của mình</b>.", t: "suy-luan" },
      { q: "Look at the graphic. How much will the woman pay?", c: ["$6", "$10", "$18", "$32"], a: 3, e: "Cô ấy nói “I'll take <b>the largest size</b>.” Dò bảng: cỡ lớn nhất là Family (2 kg) → <b>$32</b>. Lọ nhỏ $6 là loại “popular as gifts” – bẫy.", t: "bieu-do" },
      { q: "What does the woman say she brought?", c: ["Her own bag", "A shopping list", "A gift card", "Some empty jars"], a: 0, e: "“Do you need a bag?” – “No, thanks. <b>I brought my own</b>.” → cô ấy mang <b>túi riêng</b>.", t: "nghe-chi-tiet" }
    ] },
  { id: "pr3-c03", lvl: 1,
    script: [
      ["M", "Hi. I'm here to pick up a suit. Here's my ticket."],
      ["W", "Thank you. Let me look… Oh, I'm sorry. It isn't ready yet. Our cleaning machine broke down yesterday."],
      ["M", "But I have a wedding to go to tomorrow morning."],
      ["W", "I understand. The machine was repaired this morning, so your suit will be ready by five o'clock today."],
      ["M", "Five o'clock? OK, I can come back after work."],
      ["W", "And because of the delay, there's no charge for the cleaning today."],
      ["M", "Oh, that's very kind. Thank you."]
    ],
    vi: "Nam: Chào chị. Tôi đến lấy bộ com-lê. Phiếu của tôi đây. – Nữ: Cảm ơn anh. Để tôi xem… Ồ, xin lỗi anh. Nó chưa xong. Hôm qua máy giặt của chúng tôi bị hỏng. – Nam: Nhưng sáng mai tôi phải đi dự đám cưới. – Nữ: Tôi hiểu. Máy đã được sửa sáng nay, nên bộ com-lê của anh sẽ xong trước năm giờ chiều nay. – Nam: Năm giờ à? Được, tôi có thể quay lại sau giờ làm. – Nữ: Và vì sự chậm trễ này, hôm nay anh không phải trả tiền giặt. – Nam: Ồ, chị thật tốt. Cảm ơn chị.",
    qs: [
      { q: "Why is the man at the business?", c: ["To pick up some clothing", "To buy a wedding gift", "To repair a machine", "To apply for a job"], a: 0, e: "“I'm here to <b>pick up a suit</b>” → paraphrase: <b>lấy quần áo</b>. “wedding” và “machine” là bẫy lặp từ.", t: "y-chinh" },
      { q: "Why does the man say, “I have a wedding to go to tomorrow morning”?", c: ["To invite the woman to an event", "To explain that he needs the suit soon", "To ask for a different color", "To complain about the price"], a: 1, e: "Ngay sau khi nghe bộ đồ chưa xong, anh ấy nói sáng mai phải đi đám cưới → ý là <b>anh ấy cần bộ com-lê gấp</b>. Vì thế cô ấy hứa xong trước 5 giờ hôm nay.", t: "y-dinh" },
      { q: "What does the woman offer the man?", c: ["A new suit", "Free delivery", "A free cleaning service", "A coupon for next time"], a: 2, e: "“There's <b>no charge for the cleaning</b> today” → paraphrase: <b>giặt miễn phí</b>.", t: "paraphrase" }
    ] },
  { id: "pr3-c04", lvl: 1,
    script: [
      ["W", "Hi. I just started working at Fennimore Design on the sixth floor. I need a parking permit."],
      ["M", "Welcome. Do you drive to work every day?"],
      ["W", "No, only three days a week. I take the train on the other days."],
      ["M", "Then you don't need a monthly pass. A ten-day pass is cheaper for you."],
      ["W", "Sounds good. Can I pay by credit card?"],
      ["M", "Yes. And please put the permit on your front window so the security guard can see it."]
    ],
    vi: "Nữ: Chào anh. Tôi vừa bắt đầu làm ở Fennimore Design trên tầng sáu. Tôi cần thẻ gửi xe. – Nam: Chào mừng chị. Chị có lái xe đi làm hằng ngày không? – Nữ: Không, chỉ ba ngày một tuần. Những ngày còn lại tôi đi tàu. – Nam: Vậy chị không cần vé tháng. Vé mười ngày rẻ hơn cho chị. – Nữ: Nghe được đấy. Tôi trả bằng thẻ tín dụng được không? – Nam: Được. Và chị nhớ đặt thẻ gửi xe ở kính trước để nhân viên bảo vệ nhìn thấy.",
    graphic: "<table><tr><th>Parking pass</th><th>Price</th></tr><tr><td>Daily</td><td>$12</td></tr><tr><td>10-day</td><td>$95</td></tr><tr><td>Monthly</td><td>$160</td></tr><tr><td>Annual</td><td>$1,700</td></tr></table>",
    qs: [
      { q: "Who most likely is the woman?", c: ["A security guard", "A new employee", "A train conductor", "A building owner"], a: 1, e: "“I <b>just started working</b> at Fennimore Design” → <b>nhân viên mới</b>.", t: "suy-luan" },
      { q: "Look at the graphic. How much will the woman pay?", c: ["$12", "$95", "$160", "$1,700"], a: 1, e: "Anh ấy khuyên “you don't need a monthly pass. A <b>ten-day pass</b> is cheaper for you” và cô đồng ý. Dò bảng: 10-day → <b>$95</b>.", t: "bieu-do" },
      { q: "What does the man ask the woman to do?", c: ["Show her employee ID", "Park on the sixth floor", "Pay in cash", "Display the permit in her car"], a: 3, e: "“Please <b>put the permit on your front window</b> so the security guard can see it” → paraphrase: <b>để thẻ ở chỗ dễ thấy trong xe</b>. Trả thẻ tín dụng thì được.", t: "paraphrase" }
    ] },
  { id: "pr3-c05", lvl: 1,
    script: [
      ["W", "Hello. I'd like to get this poster framed. It's from a concert I went to."],
      ["M", "Nice. Do you want a wooden frame or a metal one?"],
      ["W", "Wood, I think. Something dark brown."],
      ["M", "We have that. With glass, it'll be about forty dollars. It'll take three days."],
      ["W", "Three days is fine. Can you call me when it's ready?"],
      ["M", "Sure. Just write your phone number on this card."],
      ["W", "Here you go."]
    ],
    vi: "Nữ: Xin chào. Tôi muốn đóng khung tấm áp phích này. Nó là của một buổi hòa nhạc tôi từng đi. – Nam: Đẹp đấy. Chị muốn khung gỗ hay khung kim loại? – Nữ: Gỗ, chắc vậy. Màu nâu sẫm. – Nam: Chúng tôi có loại đó. Có kính thì khoảng bốn mươi đô. Mất ba ngày. – Nữ: Ba ngày cũng được. Khi xong anh gọi cho tôi nhé? – Nam: Vâng. Chị chỉ cần ghi số điện thoại vào tấm thẻ này. – Nữ: Đây ạ.",
    qs: [
      { q: "What does the woman want to do?", c: ["Buy a concert ticket", "Have a poster framed", "Return a damaged item", "Paint some furniture"], a: 1, e: "“I'd like to get this <b>poster framed</b>.” “concert” là bẫy lặp từ.", t: "y-chinh" },
      { q: "How long will the work take?", c: ["One day", "Two days", "Three days", "Five days"], a: 2, e: "“It'll take <b>three days</b>.” – “Three days is fine.”", t: "nghe-chi-tiet" },
      { q: "What does the man ask the woman to do?", c: ["Pay a deposit", "Choose a color", "Come back tomorrow", "Provide her contact information"], a: 3, e: "“Just <b>write your phone number</b> on this card” → paraphrase: <b>cung cấp thông tin liên lạc</b>.", t: "paraphrase" }
    ] },
  { id: "pr3-c06", lvl: 1,
    script: [
      ["W", "Rudy, Hugo, are you coming to the yoga class in the break room at lunch today?"],
      ["M", "I'd like to, but I don't have any exercise clothes here."],
      ["W", "You don't need them. The teacher says normal office clothes are fine."],
      ["M2", "Actually, I'm the one who organized the class. The company pays for the teacher, so it's free for all staff."],
      ["M", "Free? Then I'll definitely come. What time does it start?"],
      ["M2", "At twelve fifteen. It's only thirty minutes, so you'll still have time to eat."],
      ["W", "Great. I'll bring an extra mat for you, Rudy."]
    ],
    vi: "Nữ: Rudy, Hugo, trưa nay hai anh có đến lớp yoga ở phòng nghỉ không? – Nam: Tôi muốn lắm, nhưng ở đây tôi không có quần áo tập. – Nữ: Không cần đâu. Giáo viên nói mặc đồ công sở bình thường là được. – Nam 2: Thật ra tôi là người tổ chức lớp này. Công ty trả tiền giáo viên, nên lớp miễn phí cho mọi nhân viên. – Nam: Miễn phí à? Vậy chắc chắn tôi sẽ đến. Mấy giờ bắt đầu? – Nam 2: Mười hai giờ mười lăm. Chỉ ba mươi phút thôi, nên anh vẫn còn thời gian ăn trưa. – Nữ: Tuyệt. Tôi sẽ mang thêm một tấm thảm cho anh, Rudy.",
    qs: [
      { q: "What are the speakers mainly discussing?", c: ["A clothing sale", "A lunch order", "An exercise class at work", "A new break room"], a: 2, e: "“Are you coming to the <b>yoga class</b> in the break room at lunch today?” → <b>lớp tập thể dục ở công ty</b>.", t: "y-chinh" },
      { q: "What does the man who organized the class say about it?", c: ["It is free for employees.", "It is only for managers.", "It needs special clothing.", "It lasts one hour."], a: 0, e: "Hugo: “The company pays for the teacher, so it's <b>free for all staff</b>.” Lớp chỉ 30 phút và không cần đồ tập.", t: "paraphrase" },
      { q: "What will the woman bring for Rudy?", c: ["A sandwich", "A mat", "A schedule", "Some clothes"], a: 1, e: "“I'll bring an <b>extra mat</b> for you, Rudy.”", t: "nghe-chi-tiet" }
    ] },
  { id: "pr3-c07", lvl: 1,
    script: [
      ["W", "Good afternoon, Studio Juno Hair. How can I help you?"],
      ["M", "Hi, this is Nolan Baptiste. I have an appointment at four tomorrow, but I need to change it."],
      ["W", "No problem. When would you like to come in?"],
      ["M", "Is Saturday morning possible?"],
      ["W", "Saturday is our busiest day. Can you come at eight thirty? We open at eight."],
      ["M", "That's early, but OK. I'll be there."],
      ["W", "Great. You're booked for Saturday at eight thirty with Wren."]
    ],
    vi: "Nữ: Chào buổi chiều, tiệm tóc Studio Juno xin nghe. Tôi giúp gì được ạ? – Nam: Chào chị, tôi là Nolan Baptiste. Tôi có lịch hẹn lúc bốn giờ chiều mai nhưng cần đổi. – Nữ: Không vấn đề gì. Anh muốn đến lúc nào? – Nam: Sáng thứ Bảy được không? – Nữ: Thứ Bảy là ngày đông khách nhất của chúng tôi. Anh đến lúc tám rưỡi được không? Chúng tôi mở cửa lúc tám giờ. – Nam: Hơi sớm, nhưng được. Tôi sẽ đến. – Nữ: Tốt quá. Anh đã được đặt lịch thứ Bảy lúc tám rưỡi với Wren.",
    qs: [
      { q: "Why is the man calling?", c: ["To cancel a service", "To ask about prices", "To reschedule an appointment", "To book a table"], a: 2, e: "“I have an appointment at four tomorrow, but I <b>need to change it</b>” → <b>đổi lịch hẹn</b>.", t: "y-chinh" },
      { q: "What does the woman imply when she says, “Saturday is our busiest day”?", c: ["The salon is closed on Saturday.", "Few appointment times are available.", "Prices are higher on Saturday.", "The man should come on a weekday."], a: 1, e: "Cô ấy nói thứ Bảy đông khách nhất rồi chỉ đưa ra một giờ rất sớm (tám rưỡi) → hàm ý <b>còn ít giờ trống</b>. Tiệm vẫn mở thứ Bảy.", t: "y-dinh" },
      { q: "What time is the man's new appointment?", c: ["8:00 A.M.", "8:30 A.M.", "9:00 A.M.", "4:00 P.M."], a: 1, e: "“You're booked for Saturday at <b>eight thirty</b>.” 8:00 là giờ mở cửa, 4:00 là lịch cũ.", t: "nghe-chi-tiet" }
    ] },

  /* ===================== lvl 2 ===================== */
  { id: "pr3-c08", lvl: 2,
    script: [
      ["M", "Hi. I need to get to the airport. My flight leaves at two forty this afternoon."],
      ["W", "The airport buses leave from bay four. Here's today's schedule."],
      ["M", "It's ten fifty now. Should I take the next bus?"],
      ["W", "Actually, the eleven o'clock bus is a local one. It makes a lot of stops and takes almost two hours. I'd recommend the express after that one."],
      ["M", "That should still give me enough time to check in. How much is a ticket?"],
      ["W", "Eighteen dollars one way. But if you show your boarding pass, you get two dollars off."],
      ["M", "Oh, I have it on my phone. Here you are."]
    ],
    vi: "Nam: Chào chị. Tôi cần ra sân bay. Chuyến bay của tôi cất cánh lúc hai giờ bốn mươi chiều nay. – Nữ: Xe buýt ra sân bay khởi hành ở bến số bốn. Đây là lịch chạy hôm nay. – Nam: Bây giờ là mười giờ năm mươi. Tôi có nên đi chuyến kế tiếp không? – Nữ: Thật ra chuyến mười một giờ là xe thường. Nó dừng nhiều điểm và mất gần hai tiếng. Tôi khuyên anh đi chuyến tốc hành ngay sau đó. – Nam: Vậy tôi vẫn đủ thời gian làm thủ tục. Vé bao nhiêu tiền? – Nữ: Mười tám đô một chiều. Nhưng nếu anh xuất trình thẻ lên máy bay, anh được giảm hai đô. – Nam: Ồ, tôi có trên điện thoại. Đây ạ.",
    graphic: "<table><tr><th>Departs</th><th>Service</th><th>Arrives at airport</th></tr><tr><td>11:00</td><td>Local</td><td>12:55</td></tr><tr><td>11:30</td><td>Express</td><td>12:15</td></tr><tr><td>12:00</td><td>Local</td><td>1:55</td></tr><tr><td>12:30</td><td>Express</td><td>1:15</td></tr></table>",
    qs: [
      { q: "Where does the conversation most likely take place?", c: ["At an airline check-in counter", "At a bus station", "At a hotel front desk", "At a travel agency"], a: 1, e: "“The airport <b>buses leave from bay four</b>. Here's today's schedule” + bán vé xe → <b>bến xe buýt</b>. Làm thủ tục bay (“check in”) là việc anh ấy sẽ làm sau.", t: "suy-luan" },
      { q: "Look at the graphic. What time will the man's bus leave?", c: ["11:00", "11:30", "12:00", "12:30"], a: 1, e: "Chuyến 11:00 là xe thường; cô ấy khuyên “<b>the express after that one</b>” → chuyến tốc hành ngay sau 11:00 trong bảng là <b>11:30</b>.", t: "bieu-do" },
      { q: "How much will the man most likely pay for his ticket?", c: ["$14", "$16", "$18", "$20"], a: 1, e: "Vé “<b>Eighteen dollars</b>”, xuất trình thẻ lên máy bay được “<b>two dollars off</b>”, và anh ấy đưa thẻ ra → 18 − 2 = <b>$16</b>.", t: "suy-luan" }
    ] },
  { id: "pr3-c09", lvl: 2,
    script: [
      ["W", "Hi, we're the group from Tamsin Logistics. We signed up for the river park cleanup."],
      ["W2", "Welcome! I'm Rhea, the volunteer coordinator for the city parks department. How many of you are there?"],
      ["W", "Twelve. Ivo here organized it for our office."],
      ["M", "Hi. Where would you like us to start?"],
      ["W2", "Could half of your team pick up litter along the riverbank? The other half can help plant trees near the playground."],
      ["M", "Sure. Do we need our own gloves?"],
      ["W2", "No, we have gloves and bags at the tent. And there's a free lunch for all volunteers at noon."],
      ["M", "Great. I'll split everyone into two groups now."]
    ],
    vi: "Nữ: Chào chị, chúng tôi là nhóm từ Tamsin Logistics. Chúng tôi đã đăng ký dọn dẹp công viên ven sông. – Nữ 2: Chào mừng! Tôi là Rhea, điều phối viên tình nguyện của phòng quản lý công viên thành phố. Nhóm các bạn có bao nhiêu người? – Nữ: Mười hai. Anh Ivo đây đã tổ chức cho văn phòng chúng tôi. – Nam: Chào chị. Chị muốn chúng tôi bắt đầu từ đâu? – Nữ 2: Một nửa nhóm nhặt rác dọc bờ sông được không? Nửa còn lại có thể giúp trồng cây gần sân chơi. – Nam: Được ạ. Chúng tôi có cần mang găng tay riêng không? – Nữ 2: Không, chúng tôi có găng tay và túi ở lều. Và có bữa trưa miễn phí cho mọi tình nguyện viên lúc mười hai giờ. – Nam: Tuyệt. Tôi sẽ chia mọi người thành hai nhóm ngay.",
    qs: [
      { q: "Why are the speakers at the park?", c: ["To attend a company picnic", "To take part in a volunteer event", "To inspect a new playground", "To sell gardening supplies"], a: 1, e: "“We signed up for the river park <b>cleanup</b>” + Rhea là “<b>volunteer coordinator</b>” → <b>tham gia hoạt động tình nguyện</b>. Bữa trưa miễn phí chỉ là chi tiết phụ.", t: "y-chinh" },
      { q: "Who is Rhea?", c: ["A city employee", "A logistics manager", "A tree supplier", "A restaurant owner"], a: 0, e: "“I'm Rhea, the volunteer coordinator for the <b>city parks department</b>” → <b>nhân viên của thành phố</b>. Tamsin Logistics là công ty của hai người kia.", t: "suy-luan" },
      { q: "What will Ivo do next?", c: ["Hand out gloves", "Plant some trees", "Divide the group into teams", "Prepare lunch"], a: 2, e: "Ivo (người tổ chức, giọng nam): “I'll <b>split everyone into two groups</b> now” → paraphrase: <b>chia nhóm</b>. Găng tay đã có sẵn ở lều.", t: "paraphrase" }
    ] },
  { id: "pr3-c10", lvl: 2,
    script: [
      ["M", "Thandie, did you read the e-mail from building services about the kitchen?"],
      ["W", "Not yet. What did it say?"],
      ["M", "They're going to clean out the refrigerator every Friday at three. Anything left inside will be thrown away."],
      ["W", "Oh no. I usually leave my lunch containers in there over the weekend."],
      ["M", "Well, today's Friday, and it's already two forty-five."],
      ["W", "You're right. I'd better go get them now. Thanks for telling me."],
      ["M", "Sure. They also said to put your name on anything you leave in there."],
      ["W", "Good idea. I'll get some labels from the supply room."]
    ],
    vi: "Nam: Thandie, chị đọc e-mail của bộ phận dịch vụ tòa nhà về phòng bếp chưa? – Nữ: Chưa. Họ nói gì vậy? – Nam: Họ sẽ dọn tủ lạnh vào ba giờ chiều thứ Sáu hằng tuần. Đồ gì còn trong đó sẽ bị vứt đi. – Nữ: Ôi không. Tôi hay để hộp đựng cơm trong đó qua cuối tuần. – Nam: Ừm, hôm nay là thứ Sáu, và đã hai giờ bốn mươi lăm rồi. – Nữ: Đúng rồi. Tôi phải đi lấy ngay đây. Cảm ơn anh đã nhắc. – Nam: Không có gì. Họ cũng dặn ghi tên lên mọi thứ để trong đó. – Nữ: Ý hay. Tôi sẽ lấy ít nhãn dán ở phòng văn phòng phẩm.",
    qs: [
      { q: "What are the speakers mainly discussing?", c: ["A new kitchen policy", "A broken refrigerator", "A lunch meeting", "A building renovation"], a: 0, e: "E-mail báo “They're going to <b>clean out the refrigerator every Friday at three</b>. Anything left inside will be thrown away” → <b>quy định mới về phòng bếp</b>. Tủ lạnh không hỏng.", t: "y-chinh" },
      { q: "Why does the man say, “it's already two forty-five”?", c: ["To suggest that the woman act quickly", "To explain why he is late", "To ask the woman to leave work early", "To point out that a meeting has started"], a: 0, e: "Tủ lạnh bị dọn lúc ba giờ thứ Sáu, hôm nay thứ Sáu và đã 2:45 → chỉ còn 15 phút, ý là <b>cô ấy phải nhanh lên</b>. Cô ấy hiểu: “I'd better go get them now.”", t: "y-dinh" },
      { q: "What will the woman get from the supply room?", c: ["Plastic containers", "Cleaning products", "Some labels", "A new lunch bag"], a: 2, e: "“I'll get some <b>labels</b> from the supply room” – để ghi tên lên đồ trong tủ lạnh.", t: "nghe-chi-tiet" }
    ] },
  { id: "pr3-c11", lvl: 2,
    script: [
      ["W", "Hello. I'd like to sign up for a Spanish course. My company is opening an office in Madrid, and I'll be traveling there often."],
      ["M", "Have you studied Spanish before?"],
      ["W", "A little in school, but I've forgotten most of it. So I should probably start at the beginning."],
      ["M", "OK. We have two beginner classes. One meets in the morning, and one meets in the evening."],
      ["W", "I work until six, so mornings won't work for me."],
      ["M", "Then this one is for you. By the way, your company might pay for it. Many companies do."],
      ["W", "Good point. I'll ask my manager before I pay."]
    ],
    vi: "Nữ: Xin chào. Tôi muốn đăng ký một khóa tiếng Tây Ban Nha. Công ty tôi sắp mở văn phòng ở Madrid và tôi sẽ thường xuyên đi công tác ở đó. – Nam: Chị đã học tiếng Tây Ban Nha bao giờ chưa? – Nữ: Có học chút ít ở trường, nhưng quên gần hết rồi. Nên chắc tôi phải học lại từ đầu. – Nam: Được. Chúng tôi có hai lớp cơ bản. Một lớp học buổi sáng, một lớp học buổi tối. – Nữ: Tôi làm việc đến sáu giờ, nên buổi sáng tôi không học được. – Nam: Vậy lớp này hợp với chị. Nhân tiện, có thể công ty sẽ trả học phí cho chị. Nhiều công ty làm vậy. – Nữ: Đúng đấy. Tôi sẽ hỏi quản lý trước khi đóng tiền.",
    graphic: "<table><tr><th>Class</th><th>Level</th><th>Schedule</th></tr><tr><td>Basics A</td><td>Beginner</td><td>Tue/Thu 7:30 A.M.</td></tr><tr><td>Basics B</td><td>Beginner</td><td>Mon/Wed 6:45 P.M.</td></tr><tr><td>Conversation</td><td>Intermediate</td><td>Tue/Thu 7:00 P.M.</td></tr><tr><td>Business Spanish</td><td>Advanced</td><td>Sat 10:00 A.M.</td></tr></table>",
    qs: [
      { q: "Why does the woman want to learn Spanish?", c: ["She is moving to Madrid permanently.", "She will travel for work.", "She wants to read Spanish books.", "She is preparing for a school exam."], a: 1, e: "“My company is opening an office in Madrid, and <b>I'll be traveling there often</b>” → <b>đi công tác</b>. Cô ấy không chuyển hẳn đến đó.", t: "paraphrase" },
      { q: "Look at the graphic. Which class will the woman most likely take?", c: ["Basics A", "Basics B", "Conversation", "Business Spanish"], a: 1, e: "Cô ấy cần lớp mới bắt đầu (“start at the beginning”) và không học buổi sáng (“mornings won't work”). Dò bảng: lớp Beginner buổi tối là <b>Basics B</b> (6:45 P.M.). Business Spanish là bẫy vì cô ấy đi công tác, nhưng lớp đó dành cho trình độ cao.", t: "bieu-do" },
      { q: "What will the woman do before paying?", c: ["Take a placement test", "Visit a classroom", "Talk to her manager", "Buy a textbook"], a: 2, e: "“I'll <b>ask my manager</b> before I pay.”", t: "nghe-chi-tiet" }
    ] },
  { id: "pr3-c12", lvl: 2,
    script: [
      ["M", "Hi. I'm moving to a smaller apartment, and I need to store some furniture for a few months."],
      ["W", "OK. What do you need to store?"],
      ["M", "A sofa, a desk, a bed, and about ten boxes."],
      ["W", "Then you'll need at least a medium unit. But we're actually out of medium units right now."],
      ["M", "Oh. The next size up, then, I guess."],
      ["W", "Yes. And this month, the first month is half price on all units."],
      ["M", "That's great. Can I see the unit before I sign anything?"],
      ["W", "Of course. I'll take you there now."]
    ],
    vi: "Nam: Chào chị. Tôi sắp chuyển đến một căn hộ nhỏ hơn và cần gửi một số đồ nội thất trong vài tháng. – Nữ: Vâng. Anh cần gửi những gì? – Nam: Một bộ sofa, một bàn làm việc, một giường và khoảng mười thùng đồ. – Nữ: Vậy anh cần ít nhất một kho cỡ vừa. Nhưng hiện chúng tôi hết kho cỡ vừa rồi. – Nam: Ồ. Vậy chắc lấy cỡ lớn hơn một bậc. – Nữ: Vâng. Và tháng này, tất cả các kho đều giảm nửa giá tháng đầu. – Nam: Tuyệt quá. Tôi xem kho trước khi ký được không? – Nữ: Tất nhiên. Tôi đưa anh đến đó ngay.",
    graphic: "<table><tr><th>Unit size</th><th>Monthly rate</th></tr><tr><td>Small</td><td>$45</td></tr><tr><td>Medium</td><td>$70</td></tr><tr><td>Large</td><td>$95</td></tr><tr><td>Extra Large</td><td>$130</td></tr></table>",
    qs: [
      { q: "Why does the man need a storage unit?", c: ["He is opening a store.", "He is moving into a smaller home.", "He bought new furniture.", "His office is being renovated."], a: 1, e: "“I'm <b>moving to a smaller apartment</b>” → paraphrase: <b>chuyển đến nhà nhỏ hơn</b>.", t: "paraphrase" },
      { q: "Look at the graphic. What is the regular monthly rate for the unit the man will rent?", c: ["$45", "$70", "$95", "$130"], a: 2, e: "Cần ít nhất cỡ vừa nhưng “<b>out of medium units</b>” → lấy “<b>the next size up</b>” = Large → giá thường <b>$95</b>/tháng (tháng đầu mới được giảm nửa giá).", t: "bieu-do" },
      { q: "What will the speakers most likely do next?", c: ["Sign a contract", "Pack some boxes", "Go to look at a unit", "Measure some furniture"], a: 2, e: "“Can I <b>see the unit</b> before I sign anything?” – “I'll take you there now.” → <b>đi xem kho</b>. Ký hợp đồng là việc để sau.", t: "suy-luan" }
    ] },
  { id: "pr3-c13", lvl: 2,
    script: [
      ["W", "Mr. Abernethy? I'm Esme Dalgaard from the communications team. Thanks for coming to take staff photos for our new Web site."],
      ["M", "Happy to be here. Where should I set up?"],
      ["W", "We reserved the training room on the second floor. About forty employees have signed up."],
      ["M", "Forty? I was told twenty-five."],
      ["W", "I'm sorry. More people signed up yesterday. Is that going to be a problem?"],
      ["M", "Well, I can do it, but it'll take until about four o'clock. And I'll need to charge for the extra time."],
      ["W", "That's fine. I'll send everyone a schedule so nobody has to wait."]
    ],
    vi: "Nữ: Anh Abernethy phải không? Tôi là Esme Dalgaard, nhóm truyền thông. Cảm ơn anh đã đến chụp ảnh nhân viên cho trang web mới của chúng tôi. – Nam: Rất vui được đến. Tôi nên dựng máy ở đâu? – Nữ: Chúng tôi đã đặt phòng đào tạo ở tầng hai. Khoảng bốn mươi nhân viên đã đăng ký. – Nam: Bốn mươi? Tôi được báo là hai mươi lăm. – Nữ: Xin lỗi anh. Hôm qua có thêm người đăng ký. Như vậy có sao không? – Nam: Ừm, tôi làm được, nhưng sẽ kéo dài đến khoảng bốn giờ. Và tôi phải tính phí cho phần thời gian thêm. – Nữ: Không sao. Tôi sẽ gửi lịch cho mọi người để không ai phải chờ.",
    qs: [
      { q: "Who most likely is the man?", c: ["A Web designer", "A photographer", "A new employee", "A training instructor"], a: 1, e: "“Thanks for coming to <b>take staff photos</b>” và anh hỏi chỗ dựng máy → <b>thợ chụp ảnh</b>. “Web site” và “training room” là bẫy lặp từ.", t: "suy-luan" },
      { q: "Why does the man say, “I was told twenty-five”?", c: ["He thinks the room is too small.", "He wants to leave early.", "He was expecting fewer people.", "He forgot some equipment."], a: 2, e: "Nghe có “About forty employees”, anh ấy đáp mình được báo 25 người → <b>anh ấy tưởng ít người hơn</b> (ngạc nhiên). Sau đó anh nói phải làm lâu hơn và tính thêm phí.", t: "y-dinh" },
      { q: "What will the woman do next?", c: ["Book a larger room", "Cancel some sessions", "Send a schedule to employees", "Pay the man in advance"], a: 2, e: "“I'll <b>send everyone a schedule</b> so nobody has to wait.”", t: "nghe-chi-tiet" }
    ] },
  { id: "pr3-c14", lvl: 2,
    script: [
      ["M", "Hi. I'm starting a food truck business, and I'd like to park it in Calloway Square on weekdays. What do I need?"],
      ["W", "You'll need a street vending permit. You can apply here or online."],
      ["M", "I'll do it here. How long does it take?"],
      ["W", "Usually about two weeks. We need to inspect the truck's kitchen first."],
      ["M", "Two weeks? I was hoping to open next Monday."],
      ["W", "Well, if you can bring the truck in for inspection tomorrow, we might be able to finish sooner."],
      ["M", "I can do that. What time?"],
      ["W", "Any time between nine and noon. Just bring your business license with you."]
    ],
    vi: "Nam: Chào chị. Tôi đang mở một xe bán đồ ăn và muốn đỗ ở quảng trường Calloway vào các ngày trong tuần. Tôi cần những gì? – Nữ: Anh cần giấy phép bán hàng trên đường phố. Anh có thể nộp đơn ở đây hoặc trên mạng. – Nam: Tôi làm ở đây luôn. Mất bao lâu ạ? – Nữ: Thường khoảng hai tuần. Chúng tôi phải kiểm tra khu bếp trên xe trước. – Nam: Hai tuần à? Tôi định khai trương thứ Hai tới. – Nữ: Ừm, nếu ngày mai anh mang xe đến kiểm tra, có thể chúng tôi xong sớm hơn. – Nam: Tôi làm được. Mấy giờ ạ? – Nữ: Bất cứ lúc nào từ chín giờ đến trưa. Nhớ mang theo giấy phép kinh doanh.",
    qs: [
      { q: "What does the man want to do?", c: ["Rent a parking space", "Buy a used truck", "Get permission to sell food", "Hire kitchen staff"], a: 2, e: "Anh ấy mở xe bán đồ ăn và hỏi cần gì; cô ấy đáp “You'll need a <b>street vending permit</b>” → <b>xin phép bán đồ ăn</b>. “park” là bẫy lặp từ.", t: "y-chinh" },
      { q: "What must happen before a permit is approved?", c: ["The truck's kitchen must be inspected.", "The man must take a cooking class.", "The square must be cleaned.", "The man must pay a fine."], a: 0, e: "“We need to <b>inspect the truck's kitchen</b> first.”", t: "nghe-chi-tiet" },
      { q: "What should the man bring tomorrow?", c: ["A menu", "A photo of the truck", "Proof that his business is registered", "A letter from the city"], a: 2, e: "“Just bring your <b>business license</b> with you” → paraphrase: <b>giấy tờ chứng minh doanh nghiệp đã đăng ký</b>.", t: "paraphrase" }
    ] },

  /* ===================== lvl 3 ===================== */
  { id: "pr3-c15", lvl: 3,
    script: [
      ["W", "Dariusz, thanks for coming to the factory. I asked Bastien from our dye department to join us, since he mixed the colors for your order."],
      ["M", "Thanks. As I said in my e-mail, the samples you sent us look much bluer than the sage green we approved."],
      ["M2", "I compared them this morning, and you're right. We switched to a new dye supplier last month, and their green is slightly different."],
      ["M", "Our curtains go on sale in stores in six weeks. Can you still meet that date?"],
      ["M2", "If I adjust the formula today, I can have new samples ready by Thursday."],
      ["W", "And we'll run the full order on our weekend shift, so the delivery date won't change."],
      ["M", "All right. But this time, I'd like to approve the new samples in person before you start."]
    ],
    vi: "Nữ: Dariusz, cảm ơn anh đã đến nhà máy. Tôi đã mời anh Bastien bên bộ phận nhuộm tham gia, vì anh ấy là người pha màu cho đơn hàng của anh. – Nam: Cảm ơn chị. Như tôi đã viết trong e-mail, các mẫu chị gửi trông xanh dương hơn nhiều so với màu xanh lá xám mà chúng tôi đã duyệt. – Nam 2: Sáng nay tôi đã so sánh, và anh nói đúng. Tháng trước chúng tôi đổi sang nhà cung cấp thuốc nhuộm mới, và màu xanh lá của họ hơi khác. – Nam: Rèm cửa của chúng tôi sẽ lên kệ ở các cửa hàng trong sáu tuần nữa. Bên chị còn kịp hạn đó không? – Nam 2: Nếu hôm nay tôi chỉnh công thức, tôi có thể làm xong mẫu mới trước thứ Năm. – Nữ: Và chúng tôi sẽ sản xuất toàn bộ đơn hàng vào ca cuối tuần, nên ngày giao hàng sẽ không thay đổi. – Nam: Được. Nhưng lần này tôi muốn trực tiếp duyệt mẫu mới trước khi các anh chị bắt đầu.",
    qs: [
      { q: "What problem does Dariusz mention?", c: ["Some fabric arrived damaged.", "A color does not match what was approved.", "An order was sent to the wrong store.", "A supplier raised its prices."], a: 1, e: "“The samples… look much <b>bluer than the sage green we approved</b>” → <b>màu không khớp với màu đã duyệt</b>.", t: "paraphrase" },
      { q: "According to Bastien, what caused the problem?", c: ["A machine was not cleaned.", "The order form had an error.", "The company changed suppliers.", "The samples were stored in sunlight."], a: 2, e: "Bastien (thợ pha màu): “We <b>switched to a new dye supplier</b> last month, and their green is slightly different.”", t: "nghe-chi-tiet" },
      { q: "What does Dariusz request?", c: ["A discount on the order", "An earlier delivery date", "A visit to the new supplier", "A chance to check the samples himself"], a: 3, e: "“I'd like to <b>approve the new samples in person</b> before you start” → paraphrase: <b>tự mình kiểm tra mẫu</b>. Ngày giao hàng giữ nguyên, anh ấy không đòi sớm hơn.", t: "paraphrase" }
    ] },
  { id: "pr3-c16", lvl: 3,
    script: [
      ["W", "Omari, I've got the quotes from the translation agencies for our Web site. We need it in Japanese and Korean before the trade fair in Yokohama."],
      ["M", "How do they compare?"],
      ["W", "Lexiport is the cheapest, but they can't finish until after the fair."],
      ["M", "Then that won't work. What about the most expensive one?"],
      ["W", "Verbatim House is fast, but their price is well over our budget of nine thousand dollars."],
      ["M", "So that leaves two. Has either of them worked with tech companies before?"],
      ["W", "Only one—the one that's quicker. The other mostly translates legal documents."],
      ["M", "Then let's go with that one. Can you call them this afternoon?"]
    ],
    vi: "Nữ: Omari, tôi đã nhận báo giá của các công ty dịch thuật cho trang web của chúng ta. Ta cần bản tiếng Nhật và tiếng Hàn trước hội chợ thương mại ở Yokohama. – Nam: Các bên so với nhau thế nào? – Nữ: Lexiport rẻ nhất, nhưng họ phải sau hội chợ mới xong. – Nam: Vậy thì không được. Còn bên đắt nhất thì sao? – Nữ: Verbatim House làm nhanh, nhưng giá của họ vượt xa ngân sách chín nghìn đô của chúng ta. – Nam: Vậy còn hai bên. Có bên nào từng làm cho công ty công nghệ chưa? – Nữ: Chỉ một bên thôi – bên làm nhanh hơn. Bên kia chủ yếu dịch tài liệu pháp lý. – Nam: Vậy chọn bên đó. Chiều nay chị gọi cho họ được không?",
    graphic: "<table><tr><th>Agency</th><th>Price</th><th>Delivery time</th></tr><tr><td>Lexiport</td><td>$6,400</td><td>6 weeks</td></tr><tr><td>Clearword</td><td>$7,800</td><td>4 weeks</td></tr><tr><td>Talia Language Services</td><td>$8,500</td><td>3 weeks</td></tr><tr><td>Verbatim House</td><td>$11,200</td><td>2 weeks</td></tr></table>",
    qs: [
      { q: "What project are the speakers discussing?", c: ["Organizing a trade fair", "Translating a Web site", "Hiring a legal advisor", "Opening an office in Japan"], a: 1, e: "“The quotes from the <b>translation agencies for our Web site</b>. We need it in Japanese and Korean” → <b>dịch trang web</b>.", t: "y-chinh" },
      { q: "Look at the graphic. How much will the speakers' company most likely pay?", c: ["$6,400", "$7,800", "$8,500", "$11,200"], a: 2, e: "Loại Lexiport (không kịp) và Verbatim House (quá ngân sách) → còn Clearword và Talia; chọn “<b>the one that's quicker</b>” = Talia (3 tuần) → <b>$8,500</b>.", t: "bieu-do" },
      { q: "What does the man ask the woman to do?", c: ["Contact an agency", "Revise a budget", "Attend a trade fair", "Review some legal documents"], a: 0, e: "“<b>Can you call them</b> this afternoon?” → paraphrase: <b>liên hệ với công ty dịch thuật</b>.", t: "paraphrase" }
    ] },
  { id: "pr3-c17", lvl: 3,
    script: [
      ["M", "Hi. I'm going on a business trip next week, and I need someone to look after my dog for five nights."],
      ["W", "We have space from Monday to Saturday. Has your dog stayed with us before?"],
      ["M", "No, this would be the first time. His name is Pepper. He gets a bit nervous around other dogs."],
      ["W", "Then I'd suggest one of our private rooms. It's ten dollars more per night, but he won't have to share space with other dogs."],
      ["M", "That sounds better for him. Does he need any vaccinations?"],
      ["W", "Yes, we need proof of his rabies and kennel cough shots. You can e-mail the records to us before you drop him off."],
      ["M", "I'll ask my vet to send them today."]
    ],
    vi: "Nam: Chào chị. Tuần sau tôi đi công tác và cần người trông chó giúp trong năm đêm. – Nữ: Chúng tôi còn chỗ từ thứ Hai đến thứ Bảy. Chó của anh đã từng ở chỗ chúng tôi chưa? – Nam: Chưa, đây sẽ là lần đầu. Nó tên Pepper. Nó hơi sợ khi ở gần những con chó khác. – Nữ: Vậy tôi đề nghị một phòng riêng. Đắt hơn mười đô mỗi đêm, nhưng nó sẽ không phải ở chung với chó khác. – Nam: Như vậy tốt hơn cho nó. Nó có cần tiêm phòng gì không? – Nữ: Có, chúng tôi cần giấy chứng nhận tiêm phòng dại và ho cũi chó. Anh có thể e-mail hồ sơ cho chúng tôi trước khi gửi chó. – Nam: Hôm nay tôi sẽ nhờ bác sĩ thú y gửi.",
    qs: [
      { q: "What does the man need?", c: ["Care for his pet while he is away", "Medical treatment for his dog", "A hotel that accepts pets", "Someone to train his dog"], a: 0, e: "“I'm going on a business trip… I need someone to <b>look after my dog</b> for five nights” → <b>trông thú cưng khi đi vắng</b>.", t: "paraphrase" },
      { q: "Why does the woman suggest a private room?", c: ["The other rooms are fully booked.", "The dog may be uncomfortable with other animals.", "The man wants a discount.", "The dog needs special food."], a: 1, e: "Anh ấy nói Pepper “<b>gets a bit nervous around other dogs</b>”, nên cô ấy đề nghị phòng riêng để “he won't have to share space with other dogs”.", t: "suy-luan" },
      { q: "What will the man do today?", c: ["Bring his dog to the facility", "Pay an extra fee", "Book a flight", "Have some records sent"], a: 3, e: "“I'll ask my vet to <b>send them</b> today” (them = hồ sơ tiêm phòng) → <b>nhờ gửi hồ sơ</b>. Anh ấy sẽ gửi chó sau, không phải hôm nay.", t: "nghe-chi-tiet" }
    ] },
  { id: "pr3-c18", lvl: 3,
    script: [
      ["W", "Mr. Lindahl, I've finished looking at your warehouse roof. It's large enough for about two hundred solar panels."],
      ["M", "Good. How much would that save us on electricity?"],
      ["W", "Roughly forty percent a year. But there's one issue. Part of the roof is quite old, and it should be repaired before we install anything."],
      ["M", "The roof was supposed to be replaced last year, but we kept putting it off."],
      ["W", "I'd recommend doing it now. Removing the panels later to fix the roof would cost a lot more."],
      ["M", "That makes sense. Could you send me a price estimate for both jobs together?"],
      ["W", "Of course. I'll include a roofing contractor we often work with."]
    ],
    vi: "Nữ: Anh Lindahl, tôi đã khảo sát xong mái nhà kho của anh. Nó đủ rộng cho khoảng hai trăm tấm pin mặt trời. – Nam: Tốt. Như vậy chúng tôi tiết kiệm được bao nhiêu tiền điện? – Nữ: Khoảng bốn mươi phần trăm mỗi năm. Nhưng có một vấn đề. Một phần mái đã khá cũ và nên được sửa trước khi chúng tôi lắp đặt. – Nam: Lẽ ra mái đã được thay từ năm ngoái, nhưng chúng tôi cứ lần lữa mãi. – Nữ: Tôi khuyên nên làm ngay bây giờ. Sau này phải tháo pin ra để sửa mái sẽ tốn hơn nhiều. – Nam: Hợp lý. Chị gửi tôi bảng báo giá cho cả hai việc gộp lại được không? – Nữ: Tất nhiên. Tôi sẽ đưa vào cả một nhà thầu làm mái mà chúng tôi hay hợp tác.",
    qs: [
      { q: "Who most likely is the woman?", c: ["A warehouse manager", "An electricity bill collector", "A solar energy installer", "A building inspector for the city"], a: 2, e: "Cô ấy khảo sát mái để lắp “<b>solar panels</b>” và nói “before <b>we install</b> anything” → <b>người của công ty lắp pin mặt trời</b>.", t: "suy-luan" },
      { q: "What does the man imply when he says, “we kept putting it off”?", c: ["The roof repair has been delayed.", "The roof was recently replaced.", "He does not trust contractors.", "He has already paid for the repair."], a: 0, e: "“put off” = trì hoãn. Mái “was supposed to be replaced last year” nhưng họ cứ hoãn → <b>việc sửa mái bị chậm trễ</b>.", t: "y-dinh" },
      { q: "What does the man ask for?", c: ["A list of past clients", "A combined price estimate", "A discount on solar panels", "An earlier installation date"], a: 1, e: "“Could you send me a <b>price estimate for both jobs together</b>?” → <b>báo giá gộp</b>.", t: "paraphrase" }
    ] },
  { id: "pr3-c19", lvl: 3,
    script: [
      ["W", "Hi, Ewan. It's Henrietta at Wayfare magazine. I just read your draft of the article on the island ferry routes."],
      ["M", "Oh, great. What did you think?"],
      ["W", "The writing is excellent. But it's about two thousand words, and we only have space for twelve hundred."],
      ["M", "Ah. That's quite a lot to cut."],
      ["W", "I know. Maybe you could take out the history section? Our readers mostly want practical travel tips."],
      ["M", "That section took me a week to research."],
      ["W", "I understand. We could post it on our Web site as a separate piece. We'd pay you for it, of course."],
      ["M", "That works. I'll send you the shorter version by Wednesday."]
    ],
    vi: "Nữ: Chào Ewan. Tôi là Henrietta ở tạp chí Wayfare. Tôi vừa đọc bản nháp bài viết của anh về các tuyến phà ra đảo. – Nam: Ồ, tốt quá. Chị thấy thế nào? – Nữ: Văn phong rất xuất sắc. Nhưng bài dài khoảng hai nghìn chữ, mà chúng tôi chỉ còn chỗ cho một nghìn hai trăm chữ. – Nam: À. Phải cắt khá nhiều đấy. – Nữ: Tôi biết. Có lẽ anh bỏ phần lịch sử được không? Độc giả của chúng tôi chủ yếu muốn mẹo du lịch thực tế. – Nam: Phần đó tôi mất cả tuần để tìm tư liệu. – Nữ: Tôi hiểu. Chúng tôi có thể đăng nó trên trang web như một bài riêng. Tất nhiên chúng tôi sẽ trả tiền cho anh. – Nam: Vậy được. Tôi sẽ gửi chị bản rút gọn trước thứ Tư.",
    qs: [
      { q: "What problem does the woman mention about the article?", c: ["It contains factual errors.", "It is too long.", "It was submitted late.", "It needs more photos."], a: 1, e: "“It's about two thousand words, and we only have <b>space for twelve hundred</b>” → bài <b>quá dài</b>. Văn phong thì “excellent”.", t: "nghe-chi-tiet" },
      { q: "Why does the man say, “That section took me a week to research”?", c: ["To ask for more time", "To show he is reluctant to remove it", "To explain why the article was late", "To request a higher fee"], a: 1, e: "Chị biên tập đề nghị bỏ phần lịch sử; anh ấy nhắc mình mất cả tuần tìm tư liệu → hàm ý <b>tiếc, không muốn bỏ</b>. Vì vậy chị ấy mới đề xuất đăng phần đó lên web.", t: "y-dinh" },
      { q: "What does the woman offer to do?", c: ["Extend the deadline", "Print the article in two parts", "Publish a section online", "Hire a researcher"], a: 2, e: "“We could <b>post it on our Web site</b> as a separate piece” → paraphrase: <b>đăng một phần lên mạng</b>.", t: "paraphrase" }
    ] },
  { id: "pr3-c20", lvl: 3,
    script: [
      ["W", "Mr. Brodeur, welcome to the Pembury Arts Hall. This is Ansel, our sound engineer. He'll be working with your band tonight."],
      ["M2", "Nice to meet you, Ansel. I'm the band's tour manager. Our musicians will arrive around four for the sound check."],
      ["M", "Four is fine. Is there anything special they'll need on stage?"],
      ["M2", "Yes. The pianist likes to have her own speaker next to the piano so she can hear the drums clearly."],
      ["M", "We have two extra speakers in storage. I'll set one up before they get here."],
      ["W", "Also, Mr. Brodeur, the doors open to the public at six thirty, so the sound check has to be finished by then."],
      ["M2", "No problem. It usually takes only about an hour."]
    ],
    vi: "Nữ: Anh Brodeur, chào mừng anh đến Nhà hát Nghệ thuật Pembury. Đây là Ansel, kỹ sư âm thanh của chúng tôi. Anh ấy sẽ làm việc với ban nhạc của anh tối nay. – Nam 2: Rất vui được gặp anh, Ansel. Tôi là quản lý lưu diễn của ban nhạc. Các nhạc công sẽ đến khoảng bốn giờ để thử âm thanh. – Nam: Bốn giờ được. Họ có cần gì đặc biệt trên sân khấu không? – Nam 2: Có. Chị chơi piano muốn có loa riêng cạnh đàn để nghe rõ tiếng trống. – Nam: Chúng tôi có hai loa dự phòng trong kho. Tôi sẽ lắp một cái trước khi họ đến. – Nữ: Ngoài ra, anh Brodeur, sáu giờ rưỡi chúng tôi mở cửa đón khán giả, nên việc thử âm thanh phải xong trước giờ đó. – Nam 2: Không vấn đề gì. Thường chỉ mất khoảng một tiếng.",
    qs: [
      { q: "Who is Mr. Brodeur?", c: ["A sound engineer", "A pianist", "A tour manager", "The owner of the hall"], a: 2, e: "Anh Brodeur tự giới thiệu: “I'm the band's <b>tour manager</b>.” Ansel mới là kỹ sư âm thanh.", t: "nghe-chi-tiet" },
      { q: "What does the pianist want?", c: ["A speaker placed near her", "A different piano", "A later start time", "A seat closer to the audience"], a: 0, e: "“The pianist likes to have <b>her own speaker next to the piano</b>” → paraphrase: <b>một chiếc loa đặt gần cô ấy</b>.", t: "paraphrase" },
      { q: "By what time must the sound check be finished?", c: ["4:00", "5:00", "6:30", "7:00"], a: 2, e: "“The doors open to the public at <b>six thirty</b>, so the sound check has to be finished by then.” 4:00 là giờ nhạc công đến.", t: "nghe-chi-tiet" }
    ] },

  /* ===================== lvl 4 ===================== */
  { id: "pr3-c21", lvl: 4,
    script: [
      ["W", "Bertrand, the quote for the new microscope came in. It's within the grant amount, but the supplier says delivery takes ten weeks."],
      ["M", "Ten weeks? The grant money has to be spent by the end of June."],
      ["W", "Right, but what counts is when the order is paid for, not when it arrives. I checked with the research office."],
      ["M", "Oh, that's a relief. Then let's place the order this week."],
      ["W", "There's one more thing. The supplier offers on-site training for an extra fee, and none of us has used this model before."],
      ["M", "Our department budget is pretty tight this year."],
      ["W", "Then maybe we could ask whether they'd include the training if we also buy the three-year service plan. We were going to buy it anyway."],
      ["M", "Good thinking. Go ahead and ask them. I'll sign the purchase request once you hear back."]
    ],
    vi: "Nữ: Bertrand, báo giá kính hiển vi mới đã về. Nó nằm trong số tiền tài trợ, nhưng nhà cung cấp nói giao hàng mất mười tuần. – Nam: Mười tuần? Tiền tài trợ phải được chi trước cuối tháng Sáu. – Nữ: Đúng, nhưng điều được tính là thời điểm thanh toán đơn hàng, chứ không phải lúc hàng đến. Tôi đã hỏi văn phòng nghiên cứu rồi. – Nam: Ồ, thế thì nhẹ cả người. Vậy đặt hàng trong tuần này đi. – Nữ: Còn một chuyện. Nhà cung cấp có khóa đào tạo tại chỗ với phí riêng, mà chưa ai trong chúng ta từng dùng mẫu máy này. – Nam: Ngân sách của khoa năm nay khá eo hẹp. – Nữ: Vậy có lẽ ta hỏi họ xem có tặng kèm khóa đào tạo nếu ta mua thêm gói bảo trì ba năm không. Đằng nào ta cũng định mua gói đó. – Nam: Ý hay. Chị cứ hỏi họ. Khi chị nhận được trả lời, tôi sẽ ký đề nghị mua hàng.",
    qs: [
      { q: "According to the woman, what must happen by the end of June?", c: ["The equipment must be delivered.", "The equipment must be paid for.", "The staff must complete training.", "The research office must approve the grant."], a: 1, e: "“What counts is <b>when the order is paid for</b>, not when it arrives” → trước cuối tháng Sáu chỉ cần <b>thanh toán</b>, không cần nhận hàng.", t: "paraphrase" },
      { q: "What does the man imply when he says, “Our department budget is pretty tight this year”?", c: ["He wants to cancel the order.", "He is unsure they can pay for training.", "He thinks the microscope is overpriced.", "He needs a larger grant next year."], a: 1, e: "Câu này đáp lại việc đào tạo “<b>for an extra fee</b>” → hàm ý <b>khó có tiền trả phí đào tạo</b>. Vì vậy cô ấy đề xuất xin tặng kèm khóa đào tạo.", t: "y-dinh" },
      { q: "What does the woman suggest?", c: ["Choosing a cheaper model", "Asking another department for funds", "Requesting free training with a service plan", "Delaying the purchase until July"], a: 2, e: "“Ask whether they'd <b>include the training</b> if we also buy the <b>three-year service plan</b>” → <b>xin đào tạo miễn phí kèm gói bảo trì</b>.", t: "nghe-chi-tiet" }
    ] },
  { id: "pr3-c22", lvl: 4,
    script: [
      ["W", "Mr. Fairbairn, thanks for calling back. Emre from our sales department is here with me as well."],
      ["M", "Of course. I'm afraid the olive oil shipment is still being held at the port. Customs needs a corrected certificate of origin."],
      ["M2", "Corrected? What was wrong with it?"],
      ["M", "The producer listed the wrong harvest year. It's a simple fix, but the new certificate has to come from them, signed."],
      ["M2", "The thing is, we promised Ellison Markets their order by the twelfth. They're featuring it in their holiday promotion."],
      ["W", "The producer's office is in Crete, and they're seven hours ahead of us. I'll e-mail them tonight."],
      ["M", "If I receive the signed document by Wednesday morning, the containers can be released the same day."],
      ["M2", "Then I'll let Ellison know there might be a short delay, just in case."]
    ],
    vi: "Nữ: Anh Fairbairn, cảm ơn anh đã gọi lại. Anh Emre ở phòng kinh doanh cũng đang ở đây với tôi. – Nam: Vâng. Tôi e là lô dầu ô liu vẫn đang bị giữ ở cảng. Hải quan cần giấy chứng nhận xuất xứ đã được sửa. – Nam 2: Sửa à? Nó sai chỗ nào? – Nam: Nhà sản xuất ghi sai năm thu hoạch. Sửa thì đơn giản, nhưng giấy chứng nhận mới phải do họ cấp và ký. – Nam 2: Vấn đề là chúng ta đã hứa giao hàng cho Ellison Markets trước ngày mười hai. Họ đưa sản phẩm này vào chương trình khuyến mãi dịp lễ. – Nữ: Văn phòng nhà sản xuất ở đảo Crete, giờ ở đó sớm hơn chúng ta bảy tiếng. Tối nay tôi sẽ e-mail cho họ. – Nam: Nếu tôi nhận được giấy tờ có chữ ký trước sáng thứ Tư, các container có thể được thông quan ngay trong ngày. – Nam 2: Vậy tôi sẽ báo trước cho Ellison là có thể chậm một chút, để phòng hờ.",
    qs: [
      { q: "Why is the shipment being held?", c: ["A fee has not been paid.", "A document contains incorrect information.", "The containers were damaged.", "The product failed a quality test."], a: 1, e: "Hải quan cần “a <b>corrected</b> certificate of origin” vì “the producer listed the <b>wrong harvest year</b>” → <b>giấy tờ có thông tin sai</b>.", t: "paraphrase" },
      { q: "Why does the woman mention that the producer is seven hours ahead?", c: ["To explain why she will send a message tonight", "To suggest calling the producer immediately", "To complain about slow responses", "To ask for a later deadline"], a: 0, e: "Nhà sản xuất sớm hơn 7 tiếng nên e-mail gửi <b>tối nay</b> sẽ đến khi bên đó bắt đầu ngày làm việc → cô ấy giải thích <b>vì sao gửi tin vào tối nay</b>.", t: "y-dinh" },
      { q: "What will Emre most likely do?", c: ["Contact the producer in Crete", "Visit the port", "Cancel a promotion", "Warn a customer about a possible delay"], a: 3, e: "Emre (phòng kinh doanh): “I'll let <b>Ellison</b> know there might be a <b>short delay</b>” → <b>báo khách hàng có thể chậm</b>. Liên hệ nhà sản xuất là việc của người phụ nữ.", t: "nghe-chi-tiet" }
    ] },
  { id: "pr3-c23", lvl: 4,
    script: [
      ["M", "Paula, the city council approved our design for the community center, but they've cut the budget by fifteen percent."],
      ["W", "Fifteen? Then something has to change. What about the flooring in the main hall?"],
      ["M", "Right, we specified oak. Here's the comparison sheet from the supplier."],
      ["W", "Well, bamboo is cheaper, but it scratches easily. With all the sports classes planned, that's not ideal."],
      ["M", "And vinyl is the cheapest, but the council asked us to avoid it. They want natural materials."],
      ["W", "Then let's go with the one that costs less than oak but lasts just as long. I'll update the drawings."],
      ["M", "Good. I'll present the change at Thursday's meeting with the council."]
    ],
    vi: "Nam: Paula, hội đồng thành phố đã duyệt thiết kế trung tâm cộng đồng của chúng ta, nhưng họ cắt ngân sách mười lăm phần trăm. – Nữ: Mười lăm à? Vậy phải thay đổi gì đó. Còn sàn của sảnh chính thì sao? – Nam: Đúng, chúng ta đã chọn gỗ sồi. Đây là bảng so sánh của nhà cung cấp. – Nữ: Ừm, tre rẻ hơn nhưng dễ trầy. Với bao nhiêu lớp thể thao dự kiến, như vậy không ổn. – Nam: Còn vinyl rẻ nhất, nhưng hội đồng yêu cầu tránh dùng. Họ muốn vật liệu tự nhiên. – Nữ: Vậy chọn loại rẻ hơn sồi mà bền ngang sồi. Tôi sẽ cập nhật bản vẽ. – Nam: Tốt. Tôi sẽ trình bày thay đổi này ở cuộc họp với hội đồng hôm thứ Năm.",
    graphic: "<table><tr><th>Flooring</th><th>Cost per m²</th><th>Expected life</th></tr><tr><td>Vinyl</td><td>$28</td><td>10 years</td></tr><tr><td>Bamboo</td><td>$41</td><td>15 years</td></tr><tr><td>Maple</td><td>$52</td><td>25 years</td></tr><tr><td>Oak</td><td>$66</td><td>25 years</td></tr></table>",
    qs: [
      { q: "What news does the man share?", c: ["A design was rejected.", "A project budget was reduced.", "A supplier went out of business.", "A meeting was canceled."], a: 1, e: "“The council approved our design… but they've <b>cut the budget by fifteen percent</b>” → <b>ngân sách bị giảm</b>. Thiết kế được duyệt, không bị từ chối.", t: "paraphrase" },
      { q: "Look at the graphic. How much per square meter will the new flooring cost?", c: ["$28", "$41", "$52", "$66"], a: 2, e: "Loại vinyl (hội đồng không muốn) và tre (dễ trầy). Chọn loại “<b>costs less than oak but lasts just as long</b>” → maple (25 năm như oak) → <b>$52</b>.", t: "bieu-do" },
      { q: "What will the man do on Thursday?", c: ["Explain a design change to officials", "Order flooring samples", "Update some drawings", "Visit a sports class"], a: 0, e: "“I'll <b>present the change</b> at Thursday's meeting <b>with the council</b>” → paraphrase: <b>trình bày thay đổi với chính quyền</b>. Cập nhật bản vẽ là việc của Paula.", t: "paraphrase" }
    ] },
  { id: "pr3-c24", lvl: 4,
    script: [
      ["W", "OK, the beta test of our energy-tracking app ended on Friday. Akosua, you've been reading the tester feedback. What stands out?"],
      ["W2", "It's mostly positive, but about a third of testers said the sign-in process was confusing. My support team got a lot of calls about it."],
      ["M", "That's because we added a second verification step at the last minute. I can simplify it, but not without delaying the launch."],
      ["W", "By how much?"],
      ["M", "Probably two weeks."],
      ["W2", "If a third of our real customers call us, my team will be overwhelmed."],
      ["W", "Fair point. I'll talk to marketing about moving the launch date. Akosua, could you send me the exact numbers so I can show them?"],
      ["W2", "Sure. I'll put them in a short report this afternoon."]
    ],
    vi: "Nữ: Được rồi, đợt thử nghiệm beta của ứng dụng theo dõi điện năng đã kết thúc hôm thứ Sáu. Akosua, chị đã đọc phản hồi của người thử. Điều gì nổi bật? – Nữ 2: Phần lớn là tích cực, nhưng khoảng một phần ba người thử nói quy trình đăng nhập khó hiểu. Nhóm hỗ trợ của tôi nhận rất nhiều cuộc gọi về chuyện này. – Nam: Đó là vì chúng tôi thêm bước xác minh thứ hai vào phút chót. Tôi có thể đơn giản hóa nó, nhưng sẽ phải lùi ngày ra mắt. – Nữ: Lùi bao lâu? – Nam: Chắc khoảng hai tuần. – Nữ 2: Nếu một phần ba khách hàng thật gọi cho chúng tôi, nhóm tôi sẽ quá tải. – Nữ: Có lý. Tôi sẽ bàn với bộ phận marketing về việc dời ngày ra mắt. Akosua, chị gửi tôi số liệu chính xác để tôi đưa họ xem được không? – Nữ 2: Được. Chiều nay tôi sẽ tổng hợp vào một bản báo cáo ngắn.",
    qs: [
      { q: "What are the speakers mainly discussing?", c: ["Results of a product test", "A marketing campaign", "Hiring support staff", "Customer billing errors"], a: 0, e: "“The <b>beta test</b> of our energy-tracking app ended… you've been reading the <b>tester feedback</b>” → <b>kết quả thử nghiệm sản phẩm</b>.", t: "y-chinh" },
      { q: "What does Akosua imply when she says, “my team will be overwhelmed”?", c: ["She needs more training for her team.", "She supports delaying the launch.", "She wants to remove the verification step.", "She thinks the testers were wrong."], a: 1, e: "Anh lập trình viên nói sửa đăng nhập sẽ phải lùi ngày ra mắt; Akosua (trưởng nhóm hỗ trợ) nói nếu ra mắt luôn thì nhóm sẽ quá tải → hàm ý <b>ủng hộ lùi ngày ra mắt</b>. Người quản lý hiểu: “Fair point. I'll talk to marketing about moving the launch date.”", t: "y-dinh" },
      { q: "What will Akosua do this afternoon?", c: ["Call some testers", "Meet with the marketing team", "Simplify the sign-in process", "Prepare a report with figures"], a: 3, e: "“Send me the <b>exact numbers</b>” – “I'll put them in a <b>short report</b> this afternoon” → <b>làm báo cáo có số liệu</b>.", t: "paraphrase" }
    ] },

  /* ===================== lvl 5 ===================== */
  { id: "pr3-c25", lvl: 5,
    script: [
      ["W", "Mr. Drummond, before we sign the renewal, I want to raise something. Last year your team billed us for forty hours that weren't in the original scope."],
      ["M", "Yes, those were for the data migration your IT department requested in the middle of the project."],
      ["W", "I understand that. But we only found out when the invoice arrived."],
      ["M", "That's fair. For the renewal, we could add a clause requiring your written approval before any work beyond the agreed hours."],
      ["W", "That would help. And the hourly rate has gone up eight percent."],
      ["M", "Our costs have risen. But if you commit to a two-year term, I can hold it at last year's rate."],
      ["W", "Two years is a big commitment. I'd need to run that by our finance director."],
      ["M", "Of course. The offer stands until the end of the month."]
    ],
    vi: "Nữ: Anh Drummond, trước khi ký gia hạn, tôi muốn nêu một chuyện. Năm ngoái nhóm của anh tính tiền chúng tôi bốn mươi giờ không có trong phạm vi công việc ban đầu. – Nam: Vâng, đó là cho việc chuyển dữ liệu mà phòng IT của chị yêu cầu giữa chừng dự án. – Nữ: Tôi hiểu. Nhưng đến khi nhận hóa đơn chúng tôi mới biết. – Nam: Chị nói đúng. Với hợp đồng gia hạn, chúng ta có thể thêm điều khoản yêu cầu bên chị duyệt bằng văn bản trước khi làm bất kỳ việc gì vượt số giờ đã thỏa thuận. – Nữ: Như vậy sẽ tốt hơn. Còn đơn giá theo giờ đã tăng tám phần trăm. – Nam: Chi phí của chúng tôi đã tăng. Nhưng nếu chị cam kết thời hạn hai năm, tôi có thể giữ nguyên mức giá năm ngoái. – Nữ: Hai năm là cam kết lớn. Tôi cần hỏi ý kiến giám đốc tài chính. – Nam: Tất nhiên. Đề nghị này có hiệu lực đến cuối tháng.",
    qs: [
      { q: "What are the speakers mainly discussing?", c: ["The terms of a contract renewal", "A delay in a data migration", "The hiring of a finance director", "An error in an IT system"], a: 0, e: "“Before we <b>sign the renewal</b>…” rồi bàn điều khoản duyệt giờ làm thêm và đơn giá → <b>điều khoản gia hạn hợp đồng</b>. Việc chuyển dữ liệu chỉ là chuyện năm ngoái.", t: "y-chinh" },
      { q: "What does the woman imply when she says, “we only found out when the invoice arrived”?", c: ["The invoice was sent to the wrong address.", "The work was not completed.", "She should have been told before the extra work was done.", "Her IT department did not request the work."], a: 2, e: "Cô ấy không phủ nhận phòng IT đã yêu cầu (“I understand that”), nhưng phàn nàn chỉ biết khi nhận hóa đơn → hàm ý <b>lẽ ra phải được báo trước</b>. Anh ấy hiểu nên đề xuất điều khoản “written approval before any work beyond the agreed hours”.", t: "y-dinh" },
      { q: "What does the man offer if the woman agrees to a longer contract?", c: ["Extra hours at no cost", "A one-time refund", "Keeping the previous year's rate", "A meeting with his director"], a: 2, e: "“If you commit to a <b>two-year term</b>, I can <b>hold it at last year's rate</b>” → paraphrase: <b>giữ nguyên giá năm trước</b>.", t: "paraphrase" }
    ] },
  { id: "pr3-c26", lvl: 5,
    script: [
      ["W", "Anton, thanks for coming in. As I mentioned, we're opening two more cafés in the spring, so our coffee orders will go up."],
      ["M", "Congratulations. Right now you're ordering about a hundred and fifty kilos a month for your three locations, is that right?"],
      ["W", "Yes, and each new café should use about the same amount as each current one. So I'd like to know what that does to our price."],
      ["M", "It moves you up a level on our price list. I can send you a revised contract this week."],
      ["W", "Good. One more thing: our beans arrive in five-kilo bags, which take up a lot of shelf space. Is there anything larger?"],
      ["M", "We have twenty-kilo sacks, but most cafés find them too heavy to lift. A lot of our clients prefer ten-kilo bags."],
      ["W", "Let's try the ten-kilo bags at one location first and see how the staff like them."]
    ],
    vi: "Nữ: Anton, cảm ơn anh đã ghé. Như tôi đã nói, mùa xuân này chúng tôi mở thêm hai quán cà phê, nên đơn đặt cà phê sẽ tăng. – Nam: Xin chúc mừng. Hiện chị đang đặt khoảng một trăm năm mươi ký mỗi tháng cho ba địa điểm, đúng không? – Nữ: Đúng, và mỗi quán mới sẽ dùng khoảng bằng mỗi quán hiện tại. Nên tôi muốn biết điều đó ảnh hưởng thế nào đến giá. – Nam: Nó đưa chị lên một bậc trong bảng giá của chúng tôi. Tuần này tôi có thể gửi chị hợp đồng sửa đổi. – Nữ: Tốt. Một chuyện nữa: hạt cà phê đang được giao trong túi năm ký, chiếm nhiều chỗ trên kệ. Có loại lớn hơn không? – Nam: Chúng tôi có bao hai mươi ký, nhưng đa số quán thấy quá nặng để nhấc. Nhiều khách hàng thích túi mười ký hơn. – Nữ: Vậy thử túi mười ký ở một quán trước, xem nhân viên có thích không.",
    graphic: "<table><tr><th>Monthly order</th><th>Price per kg</th></tr><tr><td>50–99 kg</td><td>$24</td></tr><tr><td>100–199 kg</td><td>$21</td></tr><tr><td>200–399 kg</td><td>$19</td></tr><tr><td>400 kg or more</td><td>$17</td></tr></table>",
    qs: [
      { q: "What is the woman's business planning to do?", c: ["Change coffee suppliers", "Open additional locations", "Start roasting its own beans", "Reduce its shelf space"], a: 1, e: "“We're <b>opening two more cafés</b> in the spring” → paraphrase: <b>mở thêm địa điểm</b>.", t: "paraphrase" },
      { q: "Look at the graphic. What price per kilogram will the woman most likely pay after the new cafés open?", c: ["$17", "$19", "$21", "$24"], a: 1, e: "Hiện 150 kg cho 3 quán = 50 kg/quán. Thêm 2 quán dùng “<b>about the same amount</b>” → 5 × 50 = 250 kg/tháng → bậc 200–399 kg → <b>$19</b> (đúng như “moves you up a level” từ mức $21).", t: "bieu-do" },
      { q: "What does the woman decide to do?", c: ["Order twenty-kilo sacks", "Buy more shelves", "Test a different bag size at one café", "Sign a contract immediately"], a: 2, e: "“Let's <b>try the ten-kilo bags at one location</b> first” → <b>thử cỡ túi khác ở một quán</b>. Bao 20 ký bị chê quá nặng.", t: "paraphrase" }
    ] },
  { id: "pr3-c27", lvl: 5,
    script: [
      ["W", "Mr. Ostrowski, thank you for meeting us. I'm the location manager for the film, and this is Teodor, our director."],
      ["M", "Pleased to meet you both. I've read your application to film on Tanner Street for four days in June."],
      ["M2", "Yes. The whole street appears in the opening scene. We'd need it closed to traffic from six in the morning until eight at night."],
      ["M", "That's the difficulty. Tanner Street has three restaurants, and their owners complained a great deal about last year's street festival."],
      ["W", "We'd be happy to compensate the businesses for any lost income. We've done that in other cities."],
      ["M", "That would certainly help. I'd also suggest filming on weekdays. The restaurants are busiest on weekends."],
      ["M2", "That could work, as long as we keep the morning light. Most of the scene takes place at dawn."],
      ["M", "Then I'll draft a weekday schedule and share it with the business owners before the council votes."]
    ],
    vi: "Nữ: Anh Ostrowski, cảm ơn anh đã gặp chúng tôi. Tôi là người phụ trách bối cảnh của bộ phim, còn đây là Teodor, đạo diễn của chúng tôi. – Nam: Rất vui được gặp hai vị. Tôi đã đọc đơn xin quay phim trên phố Tanner trong bốn ngày vào tháng Sáu. – Nam 2: Vâng. Cả con phố xuất hiện trong cảnh mở đầu. Chúng tôi cần cấm xe lưu thông từ sáu giờ sáng đến tám giờ tối. – Nam: Đó chính là chỗ khó. Phố Tanner có ba nhà hàng, và chủ của họ đã phàn nàn rất nhiều về lễ hội đường phố năm ngoái. – Nữ: Chúng tôi sẵn sàng bồi thường cho các cơ sở kinh doanh về thu nhập bị mất. Chúng tôi đã làm vậy ở các thành phố khác. – Nam: Điều đó chắc chắn sẽ có ích. Tôi cũng đề nghị quay vào các ngày trong tuần. Nhà hàng đông khách nhất vào cuối tuần. – Nam 2: Có thể được, miễn là chúng tôi giữ được ánh sáng buổi sáng. Phần lớn cảnh diễn ra lúc bình minh. – Nam: Vậy tôi sẽ soạn lịch quay ngày thường và gửi cho các chủ cơ sở trước khi hội đồng biểu quyết.",
    qs: [
      { q: "Who most likely is Mr. Ostrowski?", c: ["A film director", "A restaurant owner", "A city official who reviews permits", "A festival organizer"], a: 2, e: "Anh ấy đọc “your <b>application to film</b>”, sẽ gửi lịch cho chủ cơ sở “<b>before the council votes</b>” → <b>cán bộ thành phố xét cấp phép</b>. Teodor mới là đạo diễn.", t: "suy-luan" },
      { q: "Why does Mr. Ostrowski mention last year's street festival?", c: ["To suggest a date for filming", "To indicate that local businesses may object", "To recommend a similar event", "To explain why the street is closed"], a: 1, e: "Chủ các nhà hàng “<b>complained a great deal</b>” về lễ hội năm ngoái → anh ấy ngụ ý <b>các cơ sở kinh doanh có thể phản đối</b> việc chặn phố. Vì vậy người phụ nữ đề nghị bồi thường.", t: "y-dinh" },
      { q: "What does the director say is important?", c: ["Filming in the early morning", "Using only weekend dates", "Hiring local restaurant staff", "Finishing before the festival"], a: 0, e: "“As long as we keep the <b>morning light</b>. Most of the scene takes place <b>at dawn</b>” → <b>quay vào sáng sớm</b>.", t: "paraphrase" }
    ] },
  { id: "pr3-c28", lvl: 5,
    script: [
      ["W", "Hi, Lorcan. It's Maren at Bellweather Press. I'm putting together the tour for Imogen Vance's new novel, and we'd love to include your bookstore."],
      ["M", "We'd be delighted. Her last book sold out twice here. What dates are you thinking of?"],
      ["W", "She'll be in your city on the ninth and tenth of March. Ideally, an evening reading followed by a signing."],
      ["M", "The ninth is a Thursday. We host a children's story hour that evening, but it finishes by six thirty."],
      ["W", "Would seven thirty be too tight, then?"],
      ["M", "Not at all. But our event space only holds eighty people, and last time we turned people away."],
      ["W", "Hmm. Could you sell tickets? We've found that including a copy of the book in the ticket price works well."],
      ["M", "That's worth trying. I'll set it up as soon as you confirm the date."]
    ],
    vi: "Nữ: Chào Lorcan. Tôi là Maren ở nhà xuất bản Bellweather. Tôi đang lên lịch chuyến giới thiệu tiểu thuyết mới của Imogen Vance, và chúng tôi rất muốn có hiệu sách của anh. – Nam: Chúng tôi rất vui. Cuốn trước của cô ấy bán hết hai lần ở đây. Chị dự định những ngày nào? – Nữ: Cô ấy sẽ ở thành phố của anh vào ngày chín và mười tháng Ba. Lý tưởng nhất là một buổi đọc sách buổi tối, sau đó ký tặng. – Nam: Ngày chín là thứ Năm. Tối hôm đó chúng tôi có giờ kể chuyện cho trẻ em, nhưng xong trước sáu giờ rưỡi. – Nữ: Vậy bảy giờ rưỡi có gấp quá không? – Nam: Không hề. Nhưng khu tổ chức sự kiện của chúng tôi chỉ chứa được tám mươi người, và lần trước chúng tôi đã phải từ chối bớt khách. – Nữ: Hừm. Anh bán vé được không? Chúng tôi thấy gộp luôn một cuốn sách vào giá vé rất hiệu quả. – Nam: Đáng thử đấy. Tôi sẽ thiết lập ngay khi chị xác nhận ngày.",
    qs: [
      { q: "Who most likely is the woman?", c: ["A bookstore manager", "An author", "An employee of a publisher", "A children's librarian"], a: 2, e: "“It's Maren at Bellweather <b>Press</b>. I'm putting together the tour for Imogen Vance's new novel” → <b>nhân viên nhà xuất bản</b>. Imogen Vance mới là tác giả.", t: "suy-luan" },
      { q: "What does the man imply when he says, “last time we turned people away”?", c: ["The previous event was canceled.", "The event may attract more people than the space can hold.", "Some customers were unhappy with the author.", "The store closed early that day."], a: 1, e: "Ngay trước đó anh nói khu sự kiện “<b>only holds eighty people</b>”, lần trước phải từ chối khách → hàm ý <b>lượng người đến có thể vượt sức chứa</b>. Cô ấy hiểu nên đề xuất bán vé.", t: "y-dinh" },
      { q: "What does the woman suggest?", c: ["Moving the event to a larger venue", "Holding two readings on the same day", "Selling tickets that include the book", "Canceling the children's story hour"], a: 2, e: "“Could you <b>sell tickets</b>? … <b>including a copy of the book in the ticket price</b>” → <b>bán vé kèm sách</b>.", t: "paraphrase" }
    ] }
]);
