/* ==========================================================================
   NỘI DUNG WEBSITE — chỉ cần sửa file này để đổi chữ, link, thông tin.
   Chỗ nào ghi [cần điền] là nội dung tạm, thay bằng nội dung thật.

   ẢNH: không cần sửa code. Chỉ cần bỏ ảnh vào thư mục /photos với đúng tên:
     photos/group.jpg        ảnh nhóm (đủ 7 người) — dùng làm ảnh chính + nền mờ mọi trang
     photos/poster.jpg       poster phim (trang Sản phẩm)
     photos/<id>.jpg         ảnh thẻ của từng thành viên, ví dụ photos/binh.jpg
     photos/<id>-avatar.jpg  ảnh đại diện nhỏ cạnh blog (không có thì dùng ảnh thẻ)
   Muốn dùng tên file khác thì sửa trường "photo" bên dưới.

   PDF: bỏ vào thư mục /docs với đúng tên trong phần "documents".
   ========================================================================== */

window.SITE = {
  group: {
    name: "Nhóm 7",
    tagline: "Sổ tay của bảy người cùng làm một bộ phim",
    photo: "photos/group.jpg",
    intro: [
      "[cần điền] Đoạn giới thiệu ngắn về nhóm: nhóm là ai, học lớp nào, môn gì, cùng nhau làm gì.",
      "[cần điền] Đoạn thứ hai: tinh thần của nhóm, điều làm nhóm khác biệt, mục tiêu của dự án."
    ],
    facts: [
      { label: "Thành viên", value: "7 người" },
      { label: "Lớp / Môn", value: "[cần điền]" },
      { label: "Thành lập", value: "[cần điền]" },
      { label: "Dự án", value: "Một bộ phim ngắn" }
    ]
  },

  contact: {
    phone: "[cần điền] 0900 000 000",
    zalo: "[cần điền] 0900 000 000",
    email: "[cần điền] nhom7@example.com",
    facebook: { label: "[cần điền] fb.com/nhom7", url: "#" }
  },

  /* 7 thành viên. "id" dùng cho link trang cá nhân và tên file ảnh. */
  members: [
    {
      id: "binh",
      name: "Bình",
      role: "Diễn viên chính",
      age: "[cần điền]",
      birthday: "[cần điền]",
      short: "[cần điền] Một câu giới thiệu ngắn hiện ở trang Thành viên.",
      bio: "[cần điền] Miêu tả bản thân ngắn gọn: sở thích, tính cách, vai trò trong nhóm.",
      blogs: [
        { title: "[cần điền] Tiêu đề bài blog", date: "[ngày]", body: "[cần điền] Nội dung bài blog. Có thể thêm nhiều bài bằng cách copy thêm một khối { title, date, body }." }
      ]
    },
    {
      id: "huy",
      name: "Huy",
      role: "Biên kịch · Diễn viên chính",
      age: "[cần điền]",
      birthday: "[cần điền]",
      short: "[cần điền] Một câu giới thiệu ngắn.",
      bio: "[cần điền] Miêu tả bản thân ngắn gọn.",
      blogs: [
        { title: "[cần điền] Tiêu đề bài blog", date: "[ngày]", body: "[cần điền] Nội dung bài blog." }
      ]
    },
    {
      id: "hong-dao",
      name: "Hồng Đào",
      role: "[cần điền]",
      age: "[cần điền]",
      birthday: "[cần điền]",
      short: "[cần điền] Một câu giới thiệu ngắn.",
      bio: "[cần điền] Miêu tả bản thân ngắn gọn.",
      blogs: [
        { title: "[cần điền] Tiêu đề bài blog", date: "[ngày]", body: "[cần điền] Nội dung bài blog." }
      ]
    },
    {
      id: "khai",
      name: "Khải",
      role: "Dựng phim",
      age: "[cần điền]",
      birthday: "[cần điền]",
      short: "[cần điền] Một câu giới thiệu ngắn.",
      bio: "[cần điền] Miêu tả bản thân ngắn gọn.",
      blogs: [
        { title: "[cần điền] Tiêu đề bài blog", date: "[ngày]", body: "[cần điền] Nội dung bài blog." }
      ]
    },
    {
      id: "thanh-vien-5",
      name: "[Tên thành viên 5]",
      role: "[cần điền]",
      age: "[cần điền]",
      birthday: "[cần điền]",
      short: "[cần điền] Một câu giới thiệu ngắn.",
      bio: "[cần điền] Miêu tả bản thân ngắn gọn.",
      blogs: [
        { title: "[cần điền] Tiêu đề bài blog", date: "[ngày]", body: "[cần điền] Nội dung bài blog." }
      ]
    },
    {
      id: "thanh-vien-6",
      name: "[Tên thành viên 6]",
      role: "[cần điền]",
      age: "[cần điền]",
      birthday: "[cần điền]",
      short: "[cần điền] Một câu giới thiệu ngắn.",
      bio: "[cần điền] Miêu tả bản thân ngắn gọn.",
      blogs: [
        { title: "[cần điền] Tiêu đề bài blog", date: "[ngày]", body: "[cần điền] Nội dung bài blog." }
      ]
    },
    {
      id: "thanh-vien-7",
      name: "[Tên thành viên 7]",
      role: "[cần điền]",
      age: "[cần điền]",
      birthday: "[cần điền]",
      short: "[cần điền] Một câu giới thiệu ngắn.",
      bio: "[cần điền] Miêu tả bản thân ngắn gọn.",
      blogs: [
        { title: "[cần điền] Tiêu đề bài blog", date: "[ngày]", body: "[cần điền] Nội dung bài blog." }
      ]
    }
  ],

  product: {
    title: "[cần điền] Tên bộ phim",
    /* ID video YouTube (để chế độ Unlisted). Ví dụ link https://youtu.be/abc123XYZ thì điền "abc123XYZ" */
    youtubeId: "",
    /* Link dự phòng, hiện ngay dưới video phòng khi video không load được */
    youtubeUrl: "",
    poster: "photos/poster.jpg",
    intro: [
      "[cần điền] Nguồn gốc ý tưởng: câu chuyện bắt đầu từ đâu.",
      "[cần điền] Quá trình: nhóm đã làm những gì, mất bao lâu, chia việc ra sao để có được video này."
    ],
    /* "Lá thư trao đổi" — đặt ngay dưới poster. Điền câu trả lời vào "a". */
    letters: [
      {
        title: "Câu chuyện hậu trường",
        from: "Cả nhóm",
        qa: [
          { q: "Có kỉ niệm đáng nhớ nào trong buổi quay phim không?", a: "[cần điền]" },
          { q: "Cảnh quay nào đã phải quay lại nhiều nhất, và vì sao?", a: "[cần điền]" },
          { q: "Có tình huống nào mọi người phải chỉnh sửa kịch bản ngay trên “phim trường” không? Chuyện gì đã xảy ra?", a: "[cần điền]" },
          { q: "Trong lúc thực hiện các cảnh quay, mọi người đã gặp những khó khăn gì?", a: "[cần điền]" }
        ]
      },
      {
        title: "Phỏng vấn diễn viên chính",
        from: "Bình & Huy",
        qa: [
          { q: "Khó khăn lớn nhất khi thực hiện vai diễn này là gì?", a: "[cần điền]" },
          { q: "Bạn có học được gì từ vai diễn không?", a: "[cần điền]" },
          { q: "Bạn có thấy phần nào của bản thân trong vai diễn này không? Đã từng gặp trường hợp tương tự ngoài đời chưa?", a: "[cần điền]" },
          { q: "Bạn nghĩ điều thú vị trong tính cách của nhân vật này là gì?", a: "[cần điền]" }
        ]
      },
      {
        title: "Câu chuyện về quá trình thực hiện",
        from: "Huy · Hồng Đào · Khải",
        qa: [
          { q: "Tại sao lại lựa chọn kể câu chuyện này? (Huy, người viết kịch bản)", a: "[cần điền]" },
          { q: "Tại sao lại có những cảnh thoại riêng của từng nhân vật? (Hồng Đào)", a: "[cần điền]" },
          { q: "[cần điền] Một câu hỏi về quá trình dựng phim (Khải)", a: "[cần điền]" }
        ]
      }
    ]
  },

  documents: [
    { title: "Biên bản thành lập", note: "Ngày nhóm chính thức ra đời", file: "docs/bien-ban-thanh-lap.pdf" },
    { title: "Quy tắc", note: "Những điều cả nhóm đã thống nhất", file: "docs/quy-tac.pdf" },
    { title: "Kế hoạch", note: "Lịch làm việc và phân công", file: "docs/ke-hoach.pdf" }
  ]
};
