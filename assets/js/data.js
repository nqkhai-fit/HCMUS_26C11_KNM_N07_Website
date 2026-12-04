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
      "Bảy người và những cuộc họp thâu đêm.",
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
    phone: "",
    zalo: "",
    email: "",
    facebook: { label: "", url: "" }
  },

  /* 7 thành viên. "id" là tên file ảnh và đường link trang cá nhân. */
  members: [
    { id: "binh", name: "Bình", role: "Thành viên, diễn viên chính", age: "18", birthday: "08/12/2007", short: "Vui vẻ, Hòa đồng", bio: "Thích nấu ăn",
      blogs: [{
        title: "Hành trình cùng nhóm 7",
        date: "01/12/2026",
        body: "Khi còn cấp 3, mình luôn rất sợ những việc làm nhóm và được nghe kể là lên đã học sẽ tương tự, sẽ có lần phải \"gánh team 😭\", rất rất mệt và bất lực luôn :)) Nhưng mà khi được học kỹ năng mềm ở đại học, ban đầu mình cứ nghĩ là môn này chẳng cần thiết mấy =))) Nhưng có lẽ mình đã lầm, thật ra nếu không có môn kĩ năng mềm và lúc đó Khải không mời mình vào nhóm 7 thì có lẽ mình đã không bao giờ biết làm nhóm một cách minh bạch, có kế hoạch. Tính ra như được khai sáng luôn ấy. Mình xin chân thành cảm ơn mọi người đã đồng hành với mình trên chặng hành trình này, cùng nhau có những trải nghiệm đẹp và kinh nghiệm làm việc nhóm quý giá."
      }] },
    { id: "huy", name: "Huy", role: "Thành viên, biên kịch, diễn viên chính", age: "18", birthday: "02/03/2008", short: "", bio: "",
      blogs: [{ title: "", date: "", body: "" }] },
    { id: "hong-dao", name: "Hồng Đào", role: "Thư ký, biên kịch, diễn viên", age: "18", birthday: "05/09/2008", short: "", bio: "",
      blogs: [{ title: "", date: "", body: "" }] },
    { id: "khai", name: "Khải", role: "Trưởng nhóm, quay dựng", age: "18", birthday: "18/03/2008", short: "Vừa cọc vừa hiền:>", bio: "Bóng chuyền, chạy bộ, chơi game",
      blogs: [{
        title: "Ngày đầu lập nhóm",
        date: "1/12/2026",
        body: "Tính ra nhóm mình hên ghe!! Lúc đầu tạo nhóm tui chỉ đi xung quanh gọi mọi người vào nhóm thoi mà trộm vía các thành viên ai cũng chu đáo, hòa đồng và chăm chỉ."
      }] },
    { id: "tai", name: "Tài", role: "Thành viên, diễn viên", age: "18", birthday: "14/10/2008", short: "Vui tính, thân thiện", bio: "Thích đá banh, code",
      blogs: [{
        title: "Kỷ niệm năm lớp 12",
        date: "01/12/2026",
        body: "Ở trường cấp 3 của mình mọi năm đều sẽ có tổ chức lễ hội trại xuân để chuẩn bị đón tết, thường thì sẽ diễn ra vào khoảng 2 tuần trước tết, trại xuân cho phép các học sinh trong trường tham gia dựng trại, nhảy múa,... Nói chung là rất nhiều hoạt động và đặc biệt là có thể ở lại trường qua đêm trại xuân. Nhưng điều làm mình nhớ lại là 2 ngày trước khi trại xuân diễn ra, bọn nhóm lớp mình đã rủ rê nhau ngủ lại ở trường, và dĩ nhiên nếu bị phát hiện thì tụi mình sẽ bị kỷ luật rất nặng, nhưng bọn mình vẫn làm, vì bọn mình biết đây có thể là lần cuối có thể ngồi với nhau lâu tới như vậy, và đêm hôm đó bọn mình thật sự đã ngồi với nhau tâm sự cho tới sáng rồi về. Mình thật sự rất nhớ khoảnh khắc ấy và rất muốn quay trở lại một lần nữa."
      }] },
    { id: "phuc", name: "Phúc", role: "Thành viên, diễn viên", age: "18", birthday: "25/06/2008", short: "", bio: "",
      blogs: [{ title: "", date: "", body: "" }] },
    { id: "khanh", name: "Khánh", role: "Thành viên, diễn viên", age: "18", birthday: "21/06/2008", short: "Não cá vàng :<", bio: "Thích thể thao ( điện tử ), lập trình thi đấu, nghe nhạc",
      blogs: [{
        title: "Journey with N07-KNM",
        date: "01/12/2026",
        body: "Ban đầu vào nhóm này cũng tình cờ do Khải - nhóm trưởng mời vào. Tui cũng khá sợ làm nhóm do hồi cấp 3 thì cứ theo cái form: 1 đứa làm - còn lại hưởng hết =))). Nhưng từ khi vào nhóm, tui mới được trải nghiệm làm nhóm 1 cách minh bạch rõ ràng và có định hướng. Mọi người cũng support tui rất okela và rất hòa đồng, đều nghe góp ý của nhau và đồng thời có những sáng kiến rất là wow =)))). Cho tới hiện tại, đây là nhóm mà khiến tui cảm thấy vui và có thêm trải nghiệm cho chặng đường sau này. Nhờ nhóm mà tui lại có thêm được nhiều kinh nghiệm quý báu cho tương lai sau này !!!!!!!!!"
      }] }
  ],

  product: {
    /* Tên phim / sản phẩm (lấy từ file hieuung.html, sửa nếu không đúng) */
    title: "Ignorance: Can It Be Changed? How?",
    /* ID video YouTube để Unlisted. Link https://youtu.be/abc123 thì điền "abc123" */
    youtubeId: "",
    /* Link YouTube dự phòng, hiện ngay dưới video */
    youtubeUrl: "",
    poster: "photos/poster.jpg",
    /* Giới thiệu nguồn gốc video, quá trình làm */
    intro: [
      "",
      ""
    ],
    lettersIntro: "Những lá thư trao đổi, nơi mọi người chia sẻ thêm về việc thực hiện bộ phim này.",
    /* Những lá thư trao đổi (đặt ngay dưới poster). Điền câu trả lời vào "a". */
    letters: [
      {
        title: "Câu chuyện hậu trường",
        from: "Cả nhóm",
        qa: [
          { q: "Có kỉ niệm đáng nhớ nào trong buổi quay phim không?", a: "Khải: Mọi người cười to quá bị thư viện nhắc nhở nè:D" },
          { q: "Cảnh quay nào đã phải quay lại nhiều nhất, và vì sao?", a: "Khải: Phân cảnh thoại của Khánh - Chuyên gia quên lời, thành viên nhiều clip hậu trường nhất." },
          { q: "Có tình huống nào mọi người đã phải chỉnh sửa kịch bản ngay trên \"phim trường\" không? Chuyện gì đã xảy ra, sao mọi người lại thay đổi?", a: "Khải: Phân cảnh kế cuối, phải sửa lại cả một phân cảnh khi đang quay bởi vì nội dung không hợp lý và mơ hồ." },
          { q: "Trong lúc thực hiện các cảnh quay, mọi người đã gặp những khó khăn gì?", a: "Khải: Có khó nhưng không đáng kể bởi vì cả nhóm ai cũng giữ thái độ tích cực và cực kì hợp tác vì thế đã tạo ra những cảnh quay tuyệt vời" }
        ]
      },
      {
        title: "Phỏng vấn diễn viên chính",
        from: "Bình và Huy",
        qa: [
          { q: "Khó khăn lớn nhất khi thực hiện vai diễn này là gì?", a: "" },
          { q: "Bạn có học được gì từ vai diễn không?", a: "" },
          { q: "Bạn có thấy được phần nào bản thân trong vai diễn này không? Có từng gặp những trường hợp tương tự ngoài đời chưa?", a: "" },
          { q: "Bạn nghĩ điều thú vị trong tính cách của nhân vật này là gì?", a: "" }
        ]
      },
      {
        title: "Câu chuyện về quá trình thực hiện",
        from: "Huy, Hồng Đào, Khải",
        qa: [
          { q: "Tại sao lại lựa chọn kể câu chuyện này? (Huy, người viết kịch bản)", a: "" },
          { q: "Tại sao lại có những cảnh thoại riêng của từng nhân vật? (Hồng Đào)", a: "" },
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
