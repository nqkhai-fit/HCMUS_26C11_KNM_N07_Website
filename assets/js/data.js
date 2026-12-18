/* ==========================================================================
   NHẬT KÝ NHÓM 7 · NỘI DUNG
   Chỉ cần sửa file này để thay chữ, link, thông tin.

   - Ô nào để trống ""  → trên web hiện thành dòng kẻ chấm (như dòng chờ viết
     trong sổ). Điền chữ vào là dòng kẻ tự biến mất.
   - Tránh dùng dấu — “ ” · vì 2 font của web không có các ký tự này.
     Dùng - , " thay thế.

   ẢNH (không cần sửa code, chỉ bỏ file vào thư mục /photos đúng tên):
     photos/group.jpg         ảnh nhóm đủ 7 người (ảnh chính trang chủ)
     photos/poster.jpg        poster phim (trang Sản phẩm)
     photos/<id>.jpg          ảnh từng thành viên, ví dụ photos/binh.jpg
     photos/<id>-avatar.jpg   (tuỳ chọn) ảnh nhỏ cạnh blog, không có thì dùng ảnh trên
   PDF: bỏ vào /docs đúng tên trong phần "documents".
   ========================================================================== */

window.N7_DATA = {
  group: {
    name: "Nhóm 7",
    diaryTitle: "Nhật ký Nhóm 7",
    since: "2026",
    photo: "photos/group.jpg",
    /* Thông tin nhóm (trang chủ). Mỗi dòng là một đoạn. */
    intro: [
      "Trong gần 2 tháng, nhóm đã thực hiện một bộ phim về đề tài \"Ignorance: Can it be changed?\", với bối cảnh lấy cảm hứng từ chính quá trình làm việc nhóm và học tập trên trường. Hãy cùng tìm hiểu quá trình chuẩn bị và hoàn thành bộ phim và cùng khám phá cảm nghĩ của các diễn viên qua những bài viết trên website này nhé!",
      ""
    ],
    facts: [
      { label: "Thành viên", value: "7 người" },
      { label: "Lớp", value: "26C11" },
      { label: "Môn học", value: "Kỹ năng mềm" },
      { label: "Ngày thành lập", value: "17 tháng 10 năm 2026" }
    ]
  },

  /* Thông tin liên hệ (chân trang mọi trang) */
  contact: {
    phone: "0962804560",
    zalo: "0962804560",
    email: "nqkhai2621@clc.fitus.edu.vn",
    facebook: { label: "https://www.facebook.com/khai.mice/?locale=vi_VN", url: "https://www.facebook.com/khai.mice/?locale=vi_VN" }
  },

  /* 7 thành viên. "id" là tên file ảnh và đường link trang cá nhân. */
  members: [
    { id: "binh", name: "Bình", role: "Thành viên, diễn viên chính", age: "18", birthday: "08/12/2007", short: "Vui vẻ, Hòa đồng", bio: "Thích nấu ăn",
      blogs: [{
        title: "Hành trình cùng nhóm 7",
        date: "01/12/2026",
        body: "Khi còn cấp 3, mình luôn rất sợ những việc làm nhóm và được nghe kể là lên đã học sẽ tương tự, sẽ có lần phải \"gánh team 😭\", rất rất mệt và bất lực luôn:)) Nhưng mà khi được học kỹ năng mềm ở đại học, ban đầu mình cứ nghĩ là môn này chẳng cần thiết mấy=)))Nhưng có lẽ mình đã lầm, thật ra nếu không có môn kĩ năng mềm và lúc đó Khải không mời mình vào nhóm 7 thì có lẽ mình đã không bao giờ biết làm nhóm một cách minh bạch, có kế hoạch. Tính ra như được khai sáng luôn ấy. Mình xin chân thành cảm ơn mọi người đã đồng hành với mình trên chặng hành trình này, cùng nhau có những trải nghiệm đẹp và kinh nghiệm làm việc nhóm quý giá."
      }] },
    { id: "huy", name: "Huy", role: "Thành viên, biên kịch, diễn viên chính", age: "18", birthday: "02/03/2008", short: "Vui vẻ, hòa đồng một khi đã làm quen, không thì khá nhút nhát và tự ti.", bio: "Học sinh chuyên Anh nhưng lại đi học IT :)))\nMình rất thích giải đố (kiểu cipher các thứ ý)\nTheo đuổi ước mơ làm gamedev và VFX artist",
      blogs: [{ title: "", date: "", body: "" }] },
    { id: "dao", name: "Hồng Đào", role: "Thư ký, biên kịch, diễn viên", age: "18", birthday: "05/09/2008", short: "Mình thích chụp ảnh và nghe nhạc :D", bio: "",
      blogs: [{ title: "", date: "", body: "" }] },
    { id: "khai", name: "Khải", role: "Trưởng nhóm, quay dựng", age: "18", birthday: "18/03/2008", short: "Vừa cọc vừa hiền:>", bio: "Bóng chuyền, chạy bộ, chơi game",
      blogs: [{
        title: "Ngày đầu lập nhóm",
        date: "12/1/2026",
        body: "Tính ra nhóm mình hên ghe!! Lúc đầu tạo nhóm tui chỉ đi xung quanh gọi mọi người vào nhóm thoi mà trộm vía các thành viên ai cũng chu đáo, hòa đồng và chăm chỉ."
      }] },
    { id: "tai", name: "Tài", role: "Thành viên, diễn viên", age: "18", birthday: "14/10/2008", short: "Vui tính, thân thiện", bio: "Thích đá banh, code",
      blogs: [{ title: "", date: "", body: "" }] },
    { id: "phuc", name: "Phúc", role: "Thành viên, diễn viên", age: "18", birthday: "25/06/2008", short: "Ít nói, hoà đồng", bio: "Sở thích là bóng đá, game và coding",
      blogs: [{
        title: "Lần đầu với Team 07",
        date: "02/12/2026",
        body: "Lúc phải đi chọn nhóm cho môn KNM để làm đồ án tôi không biết chọn team nào nên cứ ngồi yên cho duyên tự đến. Cũng may là được vô chung team với những người siêu tốt, hay giúp đỡ lẫn nhau và chăm chỉ. Mong sau bao cố gắng cùng nhau thì thành quả sẽ được gặt hái và đạt kết quả cao."
      }] },
    { id: "khanh", name: "Khánh", role: "Thành viên, diễn viên", age: "18", birthday: "21/06/2008", short: "Não cá vàng :<", bio: "Thích thể thao (điện tử), lập trình thi đấu, nghe nhạc",
      blogs: [{
        title: "Journey with N07-KNM",
        date: "01/12/2026",
        body: "Ban đầu vào nhóm này cũng tình cờ do Khải - nhóm trưởng mời vào. Tui cũng khá sợ làm nhóm do hồi cấp 3 thì cứ theo cái form: 1 đứa làm - còn lại hưởng hết =))). Nhưng từ khi vào nhóm, tui mới được trải nghiệm làm nhóm 1 cách minh bạch rõ ràng và có định hướng. Mọi người cũng support tui rất okela và rất hòa đồng, đều nghe góp ý của nhau và đồng thời có những sáng kiến rất là wow=)))). Cho tới hiện tại, đây là nhóm mà khiến tui cảm thấy vui và có thêm trải nghiệm cho chặng đường sau này. Nhờ nhóm mà tui lại có thêm được nhiều kinh nghiệm quý báu cho tương lai sau này!!!!!!!!!"
      }] }
  ],

  product: {
    /* Tên phim / sản phẩm (lấy từ file hieuung.html, sửa nếu không đúng) */
    title: "Ignorance: Can It Be Changed? How?",
    /* ID video YouTube để Unlisted. Link https://youtu.be/abc123 thì điền "abc123" */
    youtubeId: "JbclEsSJl74",
    /* Link YouTube dự phòng, hiện ngay dưới video */
    youtubeUrl: "https://youtu.be/JbclEsSJl74",
    poster: "photos/poster.jpg",
    /* Giới thiệu nguồn gốc video, quá trình làm */
    intro: [
      "Sự thiếu hiểu biết có thể ảnh hưởng nghiêm trọng như thế nào? Đặc biệt trong quá trình làm việc nhóm, việc thấu hiểu và chủ động tìm hiểu và lắng nghe rất quan trọng, tránh để lại hậu quả nặng nề cho tương lai.",
      ""
    ],
    lettersIntro: "Những lá thư trao đổi, nơi mọi người chia sẻ thêm về việc thực hiện bộ phim này.",
    /* Những lá thư trao đổi (đặt ngay dưới poster). Điền câu trả lời vào "a". */
    letters: [
      {
        title: "Câu chuyện hậu trường",
        from: "Cả nhóm",
        qa: [
          { q: "Có kỉ niệm đáng nhớ nào trong buổi quay phim không?", a: "Khải: Mọi người cười to quá bị thư viện nhắc nhở nè:D \nHuy: Chứng kiến cảnh script của mình bị 97% AI :)))) \nBình: Cười=))) nhiều đến mức bị thư viện nhắc" },
          { q: "Cảnh quay nào đã phải quay lại nhiều nhất, và vì sao?", a: "Khải: Phân cảnh thoại của Khánh - Chuyên gia quên lời, thành viên nhiều clip hậu trường nhất. \nHuy: Cùng ý với Khải. Có lẽ có cả các cảnh của tui tại cứ hở tí là cười, phải quay lại. \nBình: Chắc là Khánh=)))" },
          { q: "Có tình huống nào mọi người đã phải chỉnh sửa kịch bản ngay trên \"phim trường\" không? Chuyện gì đã xảy ra, sao mọi người lại thay đổi?", a: "Khải: Phân cảnh kế cuối, phải sửa lại cả một phân cảnh khi đang quay bởi vì nội dung không hợp lý và mơ hồ. \nHuy: Có thay đổi một chút ở phần intro, cụ thể là phần Bình đứng lên hỏi. Câu hỏi ban đầu dùng ngôn từ không hợp lý, dễ gây khó hiểu.\nBình: Có=)) mấy phần khá là ẢO nên tụi mình đã sửa" },
          { q: "Trong lúc thực hiện các cảnh quay, mọi người đã gặp những khó khăn gì?", a: "Khải: Có khó nhưng không đáng kể bởi vì cả nhóm ai cũng giữ thái độ tích cực và cực kì hợp tác vì thế đã tạo ra những cảnh quay tuyệt vời\nHuy: CƯỜI QUÁ NHIỀU!!!! :))) \nBình: Khá là suôn sẻ, ez bro." }
        ]
      },
      {
        title: "Phỏng vấn diễn viên chính",
        from: "Bình và Huy",
        qa: [
          { q: "Khó khăn lớn nhất khi thực hiện vai diễn này là gì?", a: "Bình: Nhìn mặt thằng Huy mắc cười:)) \nHuy: Cười. Hở tí là cười." },
          { q: "Bạn có học được gì từ vai diễn không?", a: "Huy: Nhớ đi họp đúng giờ. \nBình: Chắc là học được cách hòa đồng với bạn bè trong môi trường mới." },
          { q: "Bạn có thấy được phần nào bản thân trong vai diễn này không? Có từng gặp những trường hợp tương tự ngoài đời chưa?", a: "Bình: Bản thân thì chắc là không còn người khác thì có rồi. \nHuy: Hơi hơi á, mình spam AI khá là nhiều, nhưng mà phần lớn là cho dự án cá nhân. Còn ngoài đời thì chưa, mọi người không quá quan trọng việc sử dụng AI, cho rằng là mình có ghi lại nhật ký." },
          { q: "Bạn nghĩ điều thú vị trong tính cách của nhân vật này là gì?", a: "Huy: \"Cậu đang hỏi để biết sự thật, hay hỏi để bắt tớ nhận một tội mà các cậu cho rằng tớ mắc phải?\" Holy aura \nBình: Có vẻ độc tày.🗿🥀" }
        ]
      },
      {
        title: "Câu chuyện về quá trình thực hiện",
        from: "Huy, Hồng Đào, Khải",
        qa: [
          { q: "Tại sao lại lựa chọn kể câu chuyện này? (Huy, người viết kịch bản)", a: "Vì mình thấy nó gần gũi với tụi mình. Hơn nữa, trong những tuần đầu nhập học mình cũng được nói về vấn đề này rất nhiều, nên mình nghĩ nếu lấy nó làm chủ đề chính thì sẽ dễ viết kịch bản và dễ diễn." },
          { q: "Tại sao lại có những cảnh thoại riêng của từng nhân vật? (Hồng Đào)", a: "Mình thấy nếu chỉ diễn thôi thì hơi chán. Bình thường trong cuộc sống chắc mọi người cũng sẽ hay có mấy \"suy nghĩ\" riêng mà không nói ra thành lời, mình nghĩ nó thể hiện tính cách của mọi người khá nhiều nên mình muốn thêm cảnh này vô để giống như là nhân vật đang kể cảm xúc của mình với người xem vậy á." },
          { q: "Quá trình dựng phim có khó không? (Khải)", a: "Không khó, đa phần là cắt và ghép video để mang đến đúng cảm xúc của từng phân đoạn. Mình mong rằng khán giả sẽ có một trải nghiệm tuyệt vời khi xem phim!!!" }
        ]
      }
    ]
  },

  documents: [
    { title: "Biên bản thành lập", note: "Ngày nhóm chính thức ra đời", file: "docs/bien-ban-thanh-lap.pdf" },
    { title: "Quy tắc", note: "Những điều cả nhóm cùng thống nhất", file: "docs/quy-tac.pdf" },
    { title: "Kế hoạch", note: "Lịch làm việc và phân công", file: "docs/ke-hoach.pdf" }
  ]
};
