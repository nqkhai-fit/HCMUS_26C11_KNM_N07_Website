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
    { id: "binh", name: "Bình", role: "Diễn viên chính", age: "", birthday: "", short: "", bio: "",
      blogs: [{ title: "", date: "", body: "" }] },
    { id: "huy", name: "Huy", role: "Biên kịch, diễn viên chính", age: "", birthday: "", short: "", bio: "",
      blogs: [{ title: "", date: "", body: "" }] },
    { id: "hong-dao", name: "Hồng Đào", role: "Thư ký, diễn viên", age: "", birthday: "", short: "", bio: "",
      blogs: [{ title: "", date: "", body: "" }] },
    { id: "khai", name: "Khải", role: "Trưởng nhóm, quay dựng", age: "18", birthday: "18/03/2008", short: "AhihiQK", bio: "Bóng chuyền, chạy bộ, chơi game",
      blogs: [{ title: "", date: "", body: "" }] },
    { id: "tai", name: "Tài", role: "diễn viên", age: "", birthday: "", short: "", bio: "",
      blogs: [{ title: "", date: "", body: "" }] },
    { id: "phuc", name: "Phúc", role: "diễn viên", age: "", birthday: "", short: "", bio: "",
      blogs: [{ title: "", date: "", body: "" }] },
    { id: "khanh", name: "Khánh", role: "diễn viên", age: "", birthday: "", short: "", bio: "",
      blogs: [{ title: "", date: "", body: "" }] }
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
          { q: "Có kỉ niệm đáng nhớ nào trong buổi quay phim không?", a: "" },
          { q: "Cảnh quay nào đã phải quay lại nhiều nhất, và vì sao?", a: "" },
          { q: "Có tình huống nào mọi người đã phải chỉnh sửa kịch bản ngay trên \"phim trường\" không? Chuyện gì đã xảy ra, sao mọi người lại thay đổi?", a: "" },
          { q: "Trong lúc thực hiện các cảnh quay, mọi người đã gặp những khó khăn gì?", a: "" }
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
          { q: "Một câu hỏi về quá trình dựng phim. (Khải)", a: "" }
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
