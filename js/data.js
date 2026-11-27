/* VectorSpace — dữ liệu mock (seed). Nguồn: docs/screen-list.md */
window.VS_SEED = {
  meta: { version: "1.0.0", course: "CSE122", team: "Nhóm 3 sinh viên" },

  users: [
    { id: 1, name: "Vũ Ngọc Chinh", email: "student@vs.edu.vn", password: "123456", role: "student", status: "active", joinedAt: "2026-08-20", bio: "Sinh viên Khoa CNTT — thích học Đại số tuyến tính qua hình ảnh.", completedLessons: [1, 2, 3] },
    { id: 2, name: "Trần Thị Kim Ngân", email: "ngan@vs.edu.vn", password: "123456", role: "student", status: "active", joinedAt: "2026-08-21", bio: "", completedLessons: [1, 2] },
    { id: 3, name: "Lê Hoàng Phú", email: "phu@vs.edu.vn", password: "123456", role: "student", status: "active", joinedAt: "2026-08-21", bio: "", completedLessons: [1] },
    { id: 4, name: "Nguyễn Minh Thư", email: "thu@vs.edu.vn", password: "123456", role: "student", status: "pending", joinedAt: "2026-11-20", bio: "", completedLessons: [] },
    { id: 5, name: "Phạm Quốc Bảo", email: "bao@vs.edu.vn", password: "123456", role: "student", status: "locked", joinedAt: "2026-08-22", bio: "", completedLessons: [] },
    { id: 6, name: "Đỗ Thu Hà", email: "ha@vs.edu.vn", password: "123456", role: "student", status: "active", joinedAt: "2026-08-22", bio: "", completedLessons: [1, 2, 3, 4] },
    { id: 7, name: "Ngô Gia Huy", email: "huy@vs.edu.vn", password: "123456", role: "student", status: "active", joinedAt: "2026-08-25", bio: "", completedLessons: [1, 2] },
    { id: 8, name: "Bùi Anh Khoa", email: "khoa@vs.edu.vn", password: "123456", role: "student", status: "pending", joinedAt: "2026-11-21", bio: "", completedLessons: [] },
    { id: 9, name: "TS. Lê Minh Anh", email: "teacher@vs.edu.vn", password: "123456", role: "teacher", status: "active", joinedAt: "2026-07-01", bio: "Giảng viên Bộ môn Toán ứng dụng, phụ trách CSE122.", completedLessons: [] },
    { id: 10, name: "ThS. Trần Xuân Hòa", email: "hoa@vs.edu.vn", password: "123456", role: "teacher", status: "active", joinedAt: "2026-07-01", bio: "", completedLessons: [] },
    { id: 11, name: "Quản trị viên", email: "admin@vs.edu.vn", password: "123456", role: "admin", status: "active", joinedAt: "2026-06-01", bio: "Quản trị hệ thống VectorSpace.", completedLessons: [] }
  ],

  courses: [
    { id: 1, code: "CSE122", title: "Đại số tuyến tính", semester: "HKI 2025-2026", credits: 3, status: "active", lecturerId: 9, students: 42, summary: "Ma trận, định thức, không gian vector, ánh xạ tuyến tính và chéo hoá — học qua mô phỏng 2D/3D trực quan.", accent: "brand" },
    { id: 2, code: "CSE223", title: "Đại số tuyến tính nâng cao", semester: "HKII 2025-2026", credits: 3, status: "draft", lecturerId: 10, students: 0, summary: "Không gian Euclid, dạng toàn phương, phân rã SVD và ứng dụng trong học máy.", accent: "accent" },
    { id: 3, code: "GE102", title: "Toán cao cấp B", semester: "HKI 2025-2026", credits: 2, status: "archived", lecturerId: 9, students: 130, summary: "Học phần đại cương: giới hạn, đạo hàm, tích phân, hệ phương trình tuyến tính.", accent: "warn" }
  ],

  chapters: [
    { id: 1, courseId: 1, title: "Ma trận & Định thức", order: 1 },
    { id: 2, courseId: 1, title: "Không gian vector", order: 2 },
    { id: 3, courseId: 1, title: "Ánh xạ tuyến tính", order: 3 },
    { id: 4, courseId: 1, title: "Trị riêng & chéo hoá", order: 4 },
    { id: 5, courseId: 2, title: "Không gian có tích vô hướng", order: 1 },
    { id: 6, courseId: 3, title: "Hệ phương trình tuyến tính", order: 1 }
  ],

  lessons: [
    {
      id: 1, courseId: 1, chapterId: 1, order: 1, title: "Ma trận và các phép toán", duration: 25, status: "published", hasSim: true,
      summary: "Khái niệm ma trận, cộng/nhân hai ma trận, ma trận chuyển vị và các tính chất cơ bản.",
      objectives: ["Nhận biết cấp của một ma trận", "Thực hiện cộng, nhân hai ma trận", "Hiểu vì sao AB thường khác BA"],
      content: `
        <h3>1. Định nghĩa</h3>
        <p>Một ma trận cấp <b>m x n</b> là một bảng số gồm m dòng, n cột. Phần tử ở dòng i, cột j ký hiệu là <span class="m">a<sub>ij</sub></span>.</p>
        <div class="formula">A = [ a<sub>ij</sub> ]<sub>mxn</sub> = [[2, 1], [3, 4]]</div>
        <h3>2. Phép cộng và nhân với số</h3>
        <p>Cộng hai ma trận cùng cấp: cộng từng vị trí tương ứng. Nhân ma trận với số: nhân mọi phần tử với số đó.</p>
        <div class="formula">(A + B)<sub>ij</sub> = a<sub>ij</sub> + b<sub>ij</sub> &nbsp;&nbsp;·&nbsp;&nbsp; (kA)<sub>ij</sub> = k · a<sub>ij</sub></div>
        <h3>3. Phép nhân hai ma trận</h3>
        <p><b>AB = C</b> với <span class="m">c<sub>ij</sub> = Σ<sub>k</sub> a<sub>ik</sub>b<sub>kj</sub></span>. Điều kiện: số cột của A bằng số dòng của B.</p>
        <div class="notice info">Lưu ý: <b>AB ≠ BA</b> nói chung — phép nhân ma trận không giao hoán. Đây là khác biệt lớn nhất so với số thực.</div>
        <h3>4. Chuyển vị</h3>
        <p>Ma trận chuyển vị Aᵀ thu được bằng cách đổi dòng thành cột. Luôn có (Aᵀ)ᵀ = A và (AB)ᵀ = BᵀAᵀ.</p>
      `
    },
    {
      id: 2, courseId: 1, chapterId: 1, order: 2, title: "Định thức: định nghĩa và tính chất", duration: 30, status: "published", hasSim: true,
      summary: "Định thức là đại lượng số học gắn với ma trận vuông, bằng hệ số co giãn diện tích/thể tích của phép biến đổi.",
      objectives: ["Tính định thức cấp 2, cấp 3", "Dùng định thức kiểm tra khả nghịch", "Hiểu định thức như hệ số thể tích"],
      content: `
        <h3>1. Định thức cấp 2</h3>
        <div class="formula">det [[a, b], [c, d]] = ad − bc</div>
        <p>Ví dụ: det [[2, 1], [3, 4]] = 2·4 − 1·3 = 5.</p>
        <h3>2. Định thức cấp 3 — khai triển theo hàng</h3>
        <div class="formula">det A = Σ (−1)<sup>1+j</sup> a<sub>1j</sub> M<sub>1j</sub></div>
        <p>với M<sub>1j</sub> là định thức con thu được khi bỏ dòng 1 và cột j.</p>
        <h3>3. Tính chất quan trọng</h3>
        <ul>
          <li>Đổi hai dòng: định thức đổi dấu.</li>
          <li>Nhân một dòng với k: định thức nhân k.</li>
          <li>Cộng bội một dòng vào dòng khác: định thức <b>không đổi</b> — nền tảng của khử Gauss.</li>
          <li>det(AB) = det(A)·det(B); det(Aᵀ) = det(A).</li>
          <li>A khả nghịch ⇔ det(A) ≠ 0.</li>
        </ul>
        <h3>4. Ý nghĩa hình học</h3>
        <p>Với ma trận 2×2, |det| là hệ số diện tích; với 3×3, |det| là hệ số thể tích. Nếu det = 0, phép biến đổi <b>làm dẹt</b> không gian xuống chiều thấp hơn. Hãy thử trong Phòng lab 3D ở tab “Biến đổi 3D”.</p>
      `
    },
    {
      id: 3, courseId: 1, chapterId: 1, order: 3, title: "Khử Gauss và hạng ma trận", duration: 35, status: "published", hasSim: true,
      summary: "Dùng phép biến đổi sơ cấp đưa ma trận về dạng bậc thang để giải hệ phương trình và tìm hạng.",
      objectives: ["Thực hiện 3 phép biến đổi sơ cấp trên dòng", "Đưa ma trận về dạng bậc thang", "Tìm hạng và giải hệ Ax = b"],
      content: `
        <h3>1. Ba phép biến đổi sơ cấp trên dòng</h3>
        <ol>
          <li>Đổi chỗ hai dòng: R<sub>i</sub> ↔ R<sub>j</sub>.</li>
          <li>Nhân một dòng với số khác 0: R<sub>i</sub> ← k·R<sub>i</sub>.</li>
          <li>Cộng bội một dòng vào dòng khác: R<sub>i</sub> ← R<sub>i</sub> + k·R<sub>j</sub>.</li>
        </ol>
        <p>Các phép này không làm đổi tập nghiệm của hệ, và không làm đổi hạng của ma trận.</p>
        <h3>2. Hạng của ma trận</h3>
        <p>Hạng rank(A) là số dòng khác 0 của dạng bậc thang — chính là số chiều của không gian dòng (và cũng bằng số chiều không gian cột).</p>
        <h3>3. Liên hệ với nghiệm của hệ Ax = b</h3>
        <ul>
          <li>rank(A) = rank(A|b) = số ẩn ⇒ nghiệm duy nhất.</li>
          <li>rank(A) = rank(A|b) &lt; số ẩn ⇒ vô số nghiệm (số chiều nghiệm = n − rank).</li>
          <li>rank(A) &lt; rank(A|b) ⇒ vô nghiệm.</li>
        </ul>
        <div class="notice">Mẹo: mọi phép khử đều có thể diễn giải hình học — mỗi bước là một phép biến đổi tuyến tính bảo toàn hạng. Xem từng bước tại trang “Luyện ma trận”.</div>
      `
    },
    {
      id: 4, courseId: 1, chapterId: 2, order: 1, title: "Không gian vector và tổ hợp tuyến tính", duration: 30, status: "published", hasSim: true,
      summary: "Không gian vector Rⁿ, tổ hợp tuyến tính, span và sự phụ thuộc tuyến tính — trực quan hoá bằng mô phỏng span.",
      objectives: ["Hiểu khái niệm không gian vector", "Tính tổ hợp tuyến tính", "Xác định span của một bộ vector"],
      content: `
        <h3>1. Không gian vector Rⁿ</h3>
        <p>Tập hợp các vector n thành phần với phép cộng và nhân vô hướng. Ví dụ R² là mặt phẳng, R³ là không gian ba chiều quen thuộc.</p>
        <h3>2. Tổ hợp tuyến tính & span</h3>
        <p>Cho các vector v₁, …, vₖ. Tổ hợp tuyến tính là α₁v₁ + … + αₖvₖ. Tập tất cả các tổ hợp như vậy gọi là <b>span</b> (bao tuyến tính) của bộ vector.</p>
        <div class="formula">span{(1,0,0), (0,1,0)} = { (x, y, 0) : x, y ∈ R } — mặt phẳng z = 0</div>
        <h3>3. Độc lập và phụ thuộc tuyến tính</h3>
        <p>Bộ vector độc lập tuyến tính nếu tổ hợp bằng 0 chỉ khi mọi hệ số bằng 0. Ví dụ (1,2) và (2,4) phụ thuộc vì (2,4) = 2·(1,2).</p>
        <div class="notice info">Kéo thanh trượt α, β trong mô phỏng bên dưới: bạn sẽ thấy đầu mút vector αu + βv quét toàn bộ span của {u, v}.</div>
      `
    },
    {
      id: 5, courseId: 1, chapterId: 2, order: 2, title: "Cơ sở, chiều và không gian con", duration: 35, status: "draft", hasSim: true,
      summary: "Cơ sở là bộ vector độc lập tuyến tính sinh ra toàn bộ không gian; số phần tử của cơ sở chính là số chiều.",
      objectives: ["Nhận biết cơ sở", "Tính số chiều của không gian con", "Định lý hạng – nullity"],
      content: `<h3>Nội dung đang được biên soạn…</h3>`
    },
    {
      id: 6, courseId: 1, chapterId: 3, order: 1, title: "Ánh xạ tuyến tính & ma trận biểu diễn", duration: 40, status: "published", hasSim: true,
      summary: "Mỗi ánh xạ tuyến tính tương ứng một ma trận; xoay, co giãn, chiếu đều là các phép biến đổi tuyến tính.",
      objectives: ["Định nghĩa ánh xạ tuyến tính", "Tìm ma trận biểu diễn", "Áp dụng xoay/co giãn trên đồ hoạ"],
      content: `
        <h3>1. Định nghĩa</h3>
        <p>T: V → W là tuyến tính nếu T(u + v) = T(u) + T(v) và T(αv) = αT(v) với mọi vector, mọi vô hướng.</p>
        <h3>2. Ma trận biểu diễn</h3>
        <p>Mọi ánh xạ tuyến tính từ R² đến R² có dạng T(x) = Mx, với M là ma trận 2×2. Cột thứ j của M là ảnh của vector đơn vị e<sub>j</sub>.</p>
        <div class="formula">Xoay góc θ quanh gốc: R(θ) = [[cos θ, −sin θ], [sin θ, cos θ]] — có det = 1</div>
        <h3>3. Ứng dụng cụ thể</h3>
        <p>Trong đồ hoạ máy tính, mọi thao tác quay/nghiêng/phóng đối tượng đều được thực thi bằng nhân ma trận với tọa độ điểm. Thử đổi ma trận trong Phòng lab 3D để thấy khối lập phương bị xoay, kéo giãn hay ép dẹt.</p>
      `
    },
    {
      id: 7, courseId: 1, chapterId: 4, order: 1, title: "Trị riêng và vector riêng", duration: 40, status: "draft", hasSim: false,
      summary: "Vector riêng là vector chỉ bị co giãn (không đổi hướng) dưới phép biến đổi tuyến tính; hệ số giãn là trị riêng.",
      objectives: ["Tính đa thức đặc trưng", "Tìm trị riêng, vector riêng"],
      content: `<h3>Nội dung đang được biên soạn…</h3>`
    },
    {
      id: 8, courseId: 1, chapterId: 4, order: 2, title: "Chéo hoá ma trận", duration: 45, status: "draft", hasSim: false,
      summary: "Ma trận chéo hoá được khi có đủ vector riêng độc lập tuyến tính: A = PDP⁻¹.",
      objectives: ["Hiểu điều kiện chéo hoá", "Tính Aⁿ qua chéo hoá"],
      content: `<h3>Nội dung đang được biên soạn…</h3>`
    }
  ],

  assignments: [
    { id: 1, lessonId: 3, title: "Khử Gauss nâng cao", type: "trac_nghiem", difficulty: "trung_binh", dueDate: "2026-12-05", status: "open", questionIds: [2, 6, 10], note: "Làm trên máy tính từng bước rồi đối chiếu đáp án." },
    { id: 2, lessonId: 2, title: "Tự luận: Định thức & ứng dụng", type: "tu_luan", difficulty: "kho", dueDate: "2026-12-10", status: "open", questionIds: [17, 18], note: "Trình bày biện luận đầy đủ, ghi rõ các trường hợp." },
    { id: 3, lessonId: 4, title: "Trắc nghiệm: Không gian vector", type: "trac_nghiem", difficulty: "de", dueDate: "2026-12-03", status: "open", questionIds: [5, 9, 12], note: "" },
    { id: 4, lessonId: 5, title: "Tự luận: Cơ sở & chiều", type: "tu_luan", difficulty: "kho", dueDate: "2026-12-15", status: "open", questionIds: [16, 20], note: "Chứng minh hoặc nêu phản ví dụ rõ ràng." },
    { id: 5, lessonId: 6, title: "Ôn tập: Ánh xạ tuyến tính", type: "trac_nghiem", difficulty: "trung_binh", dueDate: "2026-12-12", status: "open", questionIds: [7, 8, 11], note: "" },
    { id: 6, lessonId: 1, title: "Bài tập tổng hợp chương 1", type: "trac_nghiem", difficulty: "de", dueDate: "2026-11-30", status: "closed", questionIds: [1, 3, 4], note: "Đã đóng để chấm điểm." }
  ],

  exams: [
    { id: 1, courseId: 1, title: "Kiểm tra giữa kỳ — Đại số tuyến tính", description: "8 câu trắc nghiệm + 2 câu tự luận, làm trong 30 phút. Trắc nghiệm chấm tự động, tự luận chờ giảng viên chấm.", minutes: 30, status: "published", questionIds: [1, 2, 3, 4, 6, 7, 10, 12, 14, 19], createdAt: "2026-11-15" },
    { id: 2, courseId: 1, title: "Luyện đề cuối kỳ", description: "Bản nháp — giảng viên đang biên soạn.", minutes: 45, status: "draft", questionIds: [5, 8, 9, 11, 13, 15, 16], createdAt: "2026-11-22" }
  ],

  questions: [
    { id: 1, type: "mcq", topic: "Định thức", difficulty: "de", content: "Định thức của ma trận A = [[2, 1], [3, 4]] bằng bao nhiêu?", options: ["5", "11", "−5", "10"], answer: 0, explanation: "det A = 2·4 − 1·3 = 8 − 3 = 5." },
    { id: 2, type: "mcq", topic: "Hạng", difficulty: "trung_binh", content: "Hạng của ma trận [[1, 2, 3], [2, 4, 6], [1, 0, 1]] là?", options: ["1", "2", "3", "0"], answer: 1, explanation: "Dòng 2 = 2 × dòng 1 nên chỉ còn 2 dòng độc lập: rank = 2." },
    { id: 3, type: "mcq", topic: "Định thức", difficulty: "de", content: "Ma trận vuông A khả nghịch khi và chỉ khi:", options: ["det A = 0", "det A ≠ 0", "tr(A) ≠ 0", "A đối xứng"], answer: 1, explanation: "A khả nghịch ⇔ det A ≠ 0. Đây là tiêu chuẩn quan trọng nhất của ma trận vuông." },
    { id: 4, type: "mcq", topic: "Không gian vector", difficulty: "de", content: "Hai vector (1, 2) và (2, 4) trong R² là:", options: ["Độc lập tuyến tính", "Phụ thuộc tuyến tính", "Trực giao", "Cơ sở của R³"], answer: 1, explanation: "(2, 4) = 2·(1, 2) nên hai vector phụ thuộc tuyến tính." },
    { id: 5, type: "mcq", topic: "Định thức", difficulty: "de", content: "Định thức của ma trận tam giác trên bằng:", options: ["Tổng các phần tử đường chéo", "Tích các phần tử đường chéo chính", "0", "2ⁿ"], answer: 1, explanation: "Với ma trận tam giác, det = tích các phần tử trên đường chéo chính." },
    { id: 6, type: "mcq", topic: "Hệ phương trình", difficulty: "trung_binh", content: "A là ma trận 3×5 có rank(A) = 3. Số chiều không gian nghiệm của Ax = 0 là:", options: ["3", "5", "2", "0"], answer: 2, explanation: "Theo định lý hạng – nullity: nullity = n − rank = 5 − 3 = 2." },
    { id: 7, type: "mcq", topic: "Trị riêng", difficulty: "trung_binh", content: "Trị riêng của ma trận [[2, 1], [0, 3]] là:", options: ["2 và 3", "1 và 2", "0 và 5", "−2 và −3"], answer: 0, explanation: "Ma trận tam giác trên nên trị riêng là các phần tử đường chéo: 2 và 3." },
    { id: 8, type: "mcq", topic: "Ánh xạ", difficulty: "de", content: "Định thức của ma trận xoay góc θ là:", options: ["1", "−1", "0", "Phụ thuộc θ"], answer: 0, explanation: "det R(θ) = cos²θ + sin²θ = 1: phép xoay bảo toàn diện tích." },
    { id: 9, type: "mcq", topic: "Không gian vector", difficulty: "trung_binh", content: "span{(1,0,0), (0,1,0)} trong R³ là:", options: ["Mặt phẳng z = 0, chiều 2", "Toàn bộ R³", "Một đường thẳng, chiều 1", "Chỉ gồm gốc toạ độ"], answer: 0, explanation: "Hai vector độc lập sinh ra mặt phẳng z = 0 có số chiều 2." },
    { id: 10, type: "mcq", topic: "Hệ phương trình", difficulty: "trung_binh", content: "Cho A khả nghịch. Hệ Ax = b:", options: ["Luôn vô nghiệm", "Luôn vô số nghiệm", "Có nghiệm duy nhất với mọi b", "Chỉ có nghiệm x = 0"], answer: 2, explanation: "A khả nghịch nên x = A⁻¹b là nghiệm duy nhất, với mọi b." },
    { id: 11, type: "mcq", topic: "Không gian vector", difficulty: "de", content: "3·(1, 2, -1) bằng:", options: ["(3, 6, -3)", "(3, 6, 3)", "(1, 6, -3)", "(3, 2, −1)"], answer: 0, explanation: "Nhân từng thành phần với 3: (3, 6, −3)." },
    { id: 12, type: "mcq", topic: "Hạng", difficulty: "de", content: "Hạng của ma trận đơn vị I₄ là:", options: ["0", "1", "4", "16"], answer: 2, explanation: "I₄ có 4 dòng độc lập tuyến tính nên rank = 4." },

    { id: 13, type: "essay", topic: "Định thức", difficulty: "de", content: "Cho ma trận A = [[2, 1], [3, 4]]. Hãy tính det(A), cho biết A có khả nghịch không và tính A⁻¹ nếu có.", hints: ["det A = ad - bc.", "A khả nghịch khi det A ≠ 0.", "A⁻¹ = (1/det A) [[d, -b], [-c, a]]."], solution: `det A = 2·4 - 1·3 = 5 ≠ 0 ⇒ A khả nghịch.

A⁻¹ = (1/5) · [[4, -1], [-3, 2]] = [[4/5, -1/5], [-3/5, 2/5]].

Kiểm tra: A·A⁻¹ = I₂. Kết quả: det A = 5, khả nghịch, A⁻¹ = [[0.8, -0.2], [-0.6, 0.4]].` },
    { id: 14, type: "essay", topic: "Không gian vector", difficulty: "de", content: "Cho u = (1, 2, -1), v = (2, 0, 3). Tính 2u - v và tích vô hướng u·v.", hints: ["Nhân vô hướng: nhân từng thành phần.", "Tích vô hướng: cộng các tích thành phần tương ứng."], solution: `2u = (2, 4, -2) ⇒ 2u - v = (2 - 2, 4 - 0, -2 - 3) = (0, 4, -5).

u·v = 1·2 + 2·0 + (-1)·3 = 2 - 3 = -1.

Hai vector lệch nhau quá 90° vì tích vô hướng âm.` },
    { id: 15, type: "essay", topic: "Hệ phương trình", difficulty: "trung_binh", content: "Giải hệ phương trình bằng phương pháp khử Gauss:\n x + y + z = 6\n 2x - y + z = 3\n x + 2y - z = 2", hints: ["Trừ 2 lần dòng 1 khỏi dòng 2.", "Khử tiếp bằng dòng 1 cho dòng 3.", "Thế ngược để tìm nghiệm."], solution: `Ma trận mở rộng:
[1  1  1 | 6]
[2 -1  1 | 3]
[1  2 -1 | 2]

Bước 1: R2 ← R2 - 2R1 ⇒ [0 -3 -1 | -9]
Bước 2: R3 ← R3 - R1 ⇒ [0  1 -2 | -4]
Bước 3: đổi R2 ↔ R3 ⇒ [0  1 -2 | -4] / [0 -3 -1 | -9]
Bước 4: R3 ← R3 + 3R2 ⇒ [0 0 -7 | -21] ⇒ z = 3.
Thế ngược: y = -4 + 2z = 2; x = 6 - y - z = 1.

Nghiệm duy nhất: (x, y, z) = (1, 2, 3).
Kiểm tra lại cả 3 phương trình đều thoả.` },
    { id: 16, type: "essay", topic: "Hạng", difficulty: "trung_binh", content: "Cho A = [[1, 2, 3], [2, 4, 6], [0, 1, 1]]. Tìm rank(A) và một cơ sở cho không gian nghiệm của Ax = 0.", hints: ["Quan sát quan hệ giữa các dòng.", "rank + nullity = số cột.", "Giải hệ bằng cách thế."], solution: `Dòng 2 = 2 x dòng 1 nên có thể bỏ. Còn [1 2 3] và [0 1 1] độc lập ⇒ rank(A) = 2.

Số cột n = 3 ⇒ nullity = 3 - 2 = 1.

Giải Ax = 0:
x + 2y + 3z = 0
y + z = 0 ⇒ y = -z
x = -2y - 3z = 2z - 3z = -z

Nghiệm: (-z, -z, z) = z·(-1, -1, 1).
Cơ sở không gian nghiệm: { (-1, -1, 1) }.` },
    { id: 17, type: "essay", topic: "Hệ phương trình", difficulty: "kho", content: "Biện luận theo tham số m hệ phương trình:\n x + y + mz = 1\n x + my + z = 1\n mx + y + z = 1", hints: ["Tính định thức ma trận hệ số theo m.", "det = -(m − 1)²(m + 2).", "Xét m = 1 và m = -2 riêng, dùng rank."], solution: `Ma trận hệ số M = [[1, 1, m], [1, m, 1], [m, 1, 1]].
Khai triển: det M = -(m - 1)²(m + 2).

Trường hợp 1 — m ≠ 1 và m ≠ -2: det M ≠ 0 ⇒ hệ có nghiệm duy nhất.
Cộng 3 phương trình: (m + 2)(x + y + z) = 3 ⇒ x + y + z = 3/(m + 2).
Do hệ đối xứng, x = y = z = (m + 1)/((m + 2)(m - 1)).
(Thay vào phương trình 1 để kiểm chứng.)

Trường hợp 2 — m = 1: ba phương trình trùng nhau thành x + y + z = 1.
rank = 1 < 3 ⇒ vô số nghiệm, nghiệm tổng quát (1 - s - t, s, t).

Trường hợp 3 — m = -2: cộng 3 phương trình cho 0 = 3 (vô lý) ⇒ hệ vô nghiệm
(vì rank(M) = 2 < rank(M|b) = 3).

Kết luận: m ∉ {1, -2}: nghiệm duy nhất; m = 1: vô số nghiệm; m = -2: vô nghiệm.` },
    { id: 18, type: "essay", topic: "Định thức", difficulty: "kho", content: "Cho A, B là ma trận vuông cấp 3 với det(A) = 2, det(B) = -3. Tính det(2A·B⁻¹·Aᵀ).", hints: ["det(kA) = kⁿ·det A với n là cấp.", "det(B⁻¹) = 1/det B.", "det(Aᵀ) = det A."], solution: `Dùng các tính chất định thức:
det(2A·B⁻¹·Aᵀ) = det(2A) · det(B⁻¹) · det(Aᵀ)
= 2³·det(A) · (1/det B) · det A
= 8 · 2 · (-1/3) · 2
= -32/3.

Lưu ý: không được viết det(2A) = 2·det A — hệ số k mũ n (n = cấp ma trận).` },
    { id: 19, type: "essay", topic: "Ứng dụng", difficulty: "trung_binh", content: "Cân bằng phản ứng hoá học: a·CH₄ + b·O₂ → c·CO₂ + d·H₂O. Lập hệ phương trình tuyến tính cho a, b, c, d và giải.", hints: ["Cân bằng theo từng nguyên tố C, H, O.", "Cho a = 1 rồi giải các ẩn còn lại.", "Nghiệm nguyên dương nhỏ nhất là tỉ lệ cân bằng."], solution: `Cân bằng nguyên tố:
C: a = c
H: 4a = 2d ⇒ d = 2a
O: 2b = 2c + d

Chọn a = 1 (chuẩn hoá): c = 1, d = 2.
Từ O: 2b = 2·1 + 2 = 4 ⇒ b = 2.

Phương trình cân bằng: CH₄ + 2O₂ → CO₂ + 2H₂O.

Đây là ví dụ ứng dụng hệ phương trình tuyến tính thuần nhất trong hoá học:
nghiệm tổng quát là t·(1, 2, 1, 2), tỉ lệ tối giản ứng với t = 1.` },
    { id: 20, type: "essay", topic: "Trị riêng", difficulty: "kho", content: "Cho ánh xạ tuyến tính T(x, y) = (2x + y, x + 2y). Tìm trị riêng, vector riêng của T; T có chéo hoá được không? Nêu ý nghĩa hình học.", hints: ["Ma trận biểu diễn M = [[2, 1], [1, 2]].", "Giải det(M - λI) = 0.", "Với mỗi λ, giải (M - λI)v = 0."], solution: `Ma trận biểu diễn M = [[2, 1], [1, 2]] (đối xứng).

Đa thức đặc trưng: det(M - λI) = (2 - λ)² - 1 = 0
⇒ 2 - λ = ±1 ⇒ λ₁ = 3, λ₂ = 1.

Với λ₁ = 3: giải (M - 3I)v = 0 ⇒ -x + y = 0 ⇒ v₁ = (1, 1).
Với λ₂ = 1: giải (M - I)v = 0 ⇒ x + y = 0 ⇒ v₂ = (1, -1).

Hai vector riêng độc lập tuyến tính ⇒ M chéo hoá được:
M = P D P⁻¹ với P = [[1, 1], [1, -1]], D = diag(3, 1).

Ý nghĩa hình học: phép biến đổi giãn mọi vector dọc đường y = x lên 3 lần,
giữ nguyên các vector dọc đường y = -x. Đây là “phép kéo giãn theo hai trục riêng”.` },

{
  id: 21,
  type: "essay",
  topic: "Định thức",
  difficulty: "trung_binh",
  content: "Cho A = [[1, 2], [3, 4]]. Tính det(A) và ma trận nghịch đảo A⁻¹.",
  hints: [
    "det A = ad - bc.",
    "A khả nghịch khi det A ≠ 0.",
    "A⁻¹ = (1/det A) [[d, -b], [-c, a]]."
  ],
  solution: "det A = 1·4 - 2·3 = -2.\nVì det A ≠ 0 nên A khả nghịch.\nA⁻¹ = (1/-2) [[4, -2], [-3, 1]] = [[-2, 1], [1.5, -0.5]]."
}
  ],

  submissions: [
    { id: 1, studentId: 1, kind: "assignment", refId: 1, title: "Khử Gauss nâng cao", score: 8.5, maxScore: 10, status: "graded", submittedAt: "2026-11-10", feedback: "Trình bày tốt, chú ý bước chọn phần tử trụ để tránh chia cho 0.", essayText: "", answers: { 2: 1, 6: 2, 10: 2 } },
    { id: 2, studentId: 1, kind: "assignment", refId: 2, title: "Tự luận: Định thức & ứng dụng", score: 7, maxScore: 10, status: "graded", submittedAt: "2026-11-12", feedback: "Trường hợp m = 1 giải đúng, phần biện luận m = -2 cần chỉ rõ rank.", essayText: "Với m = 1 hệ thành x + y + z = 1 nên vô số nghiệm. Với m = -2 em thấy tổng ba phương trình vô lý nên vô nghiệm.", answers: {} },
    { id: 3, studentId: 2, kind: "assignment", refId: 1, title: "Khử Gauss nâng cao", score: 6.5, maxScore: 10, status: "graded", submittedAt: "2026-11-10", feedback: "Cần kiểm tra lại bước khử dòng 3.", essayText: "", answers: {} },
    { id: 4, studentId: 3, kind: "assignment", refId: 2, title: "Tự luận: Định thức & ứng dụng", score: null, maxScore: 10, status: "pending", submittedAt: "2026-11-19", feedback: "", essayText: "Câu 17: Em lập det M = -(m-1)²(m+2). Nếu m khác 1 và -2 thì nghiệm duy nhất x=y=z=(m+1)/((m+2)(m-1)). Khi m=1: các phương trình trùng nhau nên vô số nghiệm (1-s-t, s, t). Khi m=-2: em cộng ba phương trình được 0=3 nên vô nghiệm. Câu 18: det = 8·2·(-1/3)·2 = -32/3.", answers: {} },
    { id: 5, studentId: 6, kind: "assignment", refId: 1, title: "Khử Gauss nâng cao", score: 9, maxScore: 10, status: "graded", submittedAt: "2026-11-11", feedback: "Rất tốt, trình bày rõ ràng từng bước.", essayText: "", answers: {} },
    { id: 6, studentId: 1, kind: "exam", refId: 1, title: "Kiểm tra giữa kỳ — Đại số tuyến tính", score: 6, maxScore: 6, status: "graded", submittedAt: "2026-11-18", feedback: "Phần trắc nghiệm đạt 6/6. Tự luận đã chấm: 3/4. Tổng 9/10.", essayText: "Câu 14: 2u-v = (0,4,-5); u·v = -1. Câu 19: CH4 + 2O2 → CO2 + 2H2O.", answers: { 1: 0, 2: 1, 3: 1, 4: 1, 6: 2, 7: 0, 10: 2, 12: 2 } },
    { id: 7, studentId: 7, kind: "assignment", refId: 4, title: "Tự luận: Cơ sở & chiều", score: null, maxScore: 10, status: "pending", submittedAt: "2026-11-21", feedback: "", essayText: "Câu 16: rank bằng 2 do dòng 2 gấp đôi dòng 1, không gian nghiệm có cơ sở (-1, -1, 1). Câu 20: trị riêng 3 và 1, vector riêng (1,1) và (1,-1), chéo hoá được vì có 2 vector riêng độc lập. Ý nghĩa: giãn theo đường y=x.", answers: {} },
    { id: 8, studentId: 2, kind: "exam", refId: 1, title: "Kiểm tra giữa kỳ — Đại số tuyến tính", score: 5.25, maxScore: 6, status: "graded", submittedAt: "2026-11-18", feedback: "Trắc nghiệm 5.25/6 — xem lại câu hạng ma trận.", essayText: "Câu 14 em tính 2u−v=(0,4,−5).", answers: { 1: 0, 2: 1, 3: 1, 4: 0, 6: 3, 7: 0, 10: 2, 12: 2 } }
  ],

  qa: [
    {
      id: 1, authorId: 2, title: "Vì sao det(AB) = det(A)·det(B)?", tags: ["Định thức", "Ma trận"], votes: 12, resolved: false, createdAt: "2026-11-14",
      body: "Mình hiểu định thức là hệ số thể tích, nhưng chưa thấy vì sao định thức của tích lại bằng tích các định thức. Bạn nào giải thích trực quan giúp mình với?",
      answers: [
        { id: 1, authorId: 9, votes: 8, best: false, createdAt: "2026-11-14", body: "Cách hiểu hình học: nếu B biến đổi mọi thể tích theo hệ số det(B), rồi A lại biến đổi tiếp theo hệ số det(A), thì hợp của hai phép biến đổi nhân thể tích với det(A)·det(B). Về đại số, có thể chứng minh bằng cách đưa A về dạng tam giác và dùng tính nhân của tích các phần tử chéo." },
        { id: 2, authorId: 1, votes: 3, best: false, createdAt: "2026-11-15", body: "Mình thấy thầy còn có một mẹo nhớ: det là 'thể tích có dấu', mà hai lần co giãn liên tiếp thì nhân hai hệ số lại. Còn chứng minh chặt chẽ thì dùng det(AB) qua phép khử về ma trận tam giác." }
      ]
    },
    {
      id: 2, authorId: 1, title: "Hạng ma trận và số nghiệm của hệ Ax = b liên hệ thế nào?", tags: ["Hạng", "Hệ phương trình"], votes: 9, resolved: true, createdAt: "2026-11-11",
      body: "Khi nào hệ vô nghiệm, vô số nghiệm hay nghiệm duy nhất? Mình hay bị nhầm giữa rank(A) và rank(A|b).",
      answers: [
        { id: 3, authorId: 9, votes: 11, best: true, createdAt: "2026-11-12", body: "So sánh rank(A) và rank(A|b): nếu rank(A) < rank(A|b) → vô nghiệm (cột b làm xuất hiện mâu thuẫn). Nếu bằng nhau và bằng số ẩn n → nghiệm duy nhất. Nếu bằng nhau nhưng nhỏ hơn n → vô số nghiệm với (n − rank) ẩn tự do." }
      ]
    },
    {
      id: 3, authorId: 6, title: "Cách chọn cơ sở cho không gian con sinh bởi 3 vector trong R⁴?", tags: ["Cơ sở", "Không gian con"], votes: 8, resolved: false, createdAt: "2026-11-16",
      body: "Cho ba vector trong R⁴, làm sao biết vector nào thừa để bỏ đi khi tìm cơ sở? Có cần đưa về dạng bậc thang không?",
      answers: []
    },
    {
      id: 4, authorId: 3, title: "Vector riêng có thể là vector 0 không?", tags: ["Trị riêng"], votes: 5, resolved: true, createdAt: "2026-11-09",
      body: "Trong định nghĩa Av = λv, nếu v = 0 thì phương trình luôn đúng với mọi λ. Vậy vector 0 có phải vector riêng không?",
      answers: [
        { id: 4, authorId: 9, votes: 6, best: true, createdAt: "2026-11-09", body: "Không. Vector 0 bị loại khỏi định nghĩa, vì nếu cho phép thì mọi λ đều 'thoả' và khái niệm mất ý nghĩa hướng bất biến. Vector riêng phải khác 0; tuy nhiên mọi vector riêng ứng với λ sẽ nằm trong không gian riêng Eλ (bao gồm cả vector 0)." }
      ]
    },
    {
      id: 5, authorId: 7, title: "Ứng dụng định thức trong đồ hoạ máy tính là gì?", tags: ["Định thức", "Ứng dụng"], votes: 15, resolved: false, createdAt: "2026-11-18",
      body: "Mình nghe nói ma trận và định thức được dùng nhiều trong game, đồ hoạ. Cụ thể định thức dùng để làm gì ạ?",
      answers: [
        { id: 5, authorId: 10, votes: 10, best: false, createdAt: "2026-11-19", body: "Định thức giúp phát hiện phép biến đổi có khả nghịch không (có thể hoàn tác không) và đo mức độ co giãn diện tích/thể tích. Ví dụ: khi dựng ma trận biến đổi đối tượng 3D, nếu det = 0 thì đối tượng bị 'dẹt' thành mặt phẳng và không thể khôi phục — lập trình viên dùng tiêu chí này để kiểm tra tính hợp lệ của ma trận camera." }
      ]
    }
  ],

  notifications: [
    { id: 1, type: "assignment", title: "Bài tập mới: Khử Gauss nâng cao", body: "Giảng viên vừa giao bài tập hạn nộp 05/12. Hãy hoàn thành đúng hạn.", time: "2026-11-22 09:15", read: false, href: "matrix-practice.html" },
    { id: 2, type: "grade", title: "Điểm tự luận đã được công bố", body: "Bài 'Tự luận: Định thức & ứng dụng' đã được chấm: 7.0/10.", time: "2026-11-20 16:40", read: false, href: "my-progress.html" },
    { id: 3, type: "qa", title: "Giảng viên trả lời câu hỏi của bạn", body: "TS. Lê Minh Anh đã trả lời câu hỏi “Hạng ma trận và số nghiệm…”.", time: "2026-11-19 10:05", read: false, href: "qa.html#/2" },
    { id: 4, type: "system", title: "Chào mừng bạn đến với VectorSpace", body: "Học Đại số tuyến tính qua mô phỏng 3D: định thức, vector, ma trận và hệ tọa độ.", time: "2026-11-10 08:00", read: true, href: "vector-visual.html" }
  ],

  flashcards: [
    { id: 1, topic: "Định thức", term: "Định thức", def: "Đại lượng số gắn với ma trận vuông; |det| là hệ số co giãn thể tích của phép biến đổi. det = 0 ⇔ ma trận suy biến." },
    { id: 2, topic: "Hạng", term: "Hạng ma trận (rank)", def: "Số dòng (hoặc cột) độc lập tuyến tính; bằng số phần tử trụ khi đưa về dạng bậc thang." },
    { id: 3, topic: "Khả nghịch", term: "Ma trận khả nghịch", def: "Ma trận vuông A có ma trận nghịch đảo A⁻¹ thoả AA⁻¹ = A⁻¹A = I. Điều kiện: det A ≠ 0." },
    { id: 4, topic: "Không gian con", term: "Không gian con", def: "Tập con khác rỗng đóng kín với phép cộng vector và nhân vô hướng." },
    { id: 5, topic: "Cơ sở", term: "Cơ sở", def: "Bộ vector độc lập tuyến tính và sinh ra toàn bộ không gian. Mọi vector có biểu diễn duy nhất qua cơ sở." },
    { id: 6, topic: "Cơ sở", term: "Số chiều", def: "Số phần tử của một cơ sở bất kỳ của không gian vector. Mọi cơ sở của cùng không gian đều có cùng số phần tử." },
    { id: 7, topic: "Không gian vector", term: "Tổ hợp tuyến tính", def: "Biểu thức α₁v₁ + α₂v₂ + … + αₖvₖ với các hệ số αᵢ là số thực." },
    { id: 8, topic: "Không gian vector", term: "Độc lập tuyến tính", def: "Bộ vector mà α₁v₁ + … + αₖvₖ = 0 chỉ xảy ra khi mọi αᵢ = 0." },
    { id: 9, topic: "Ánh xạ", term: "Ánh xạ tuyến tính", def: "Ánh xạ T thoả T(u+v) = T(u)+T(v) và T(αv) = αT(v). Biểu diễn được bằng ma trận." },
    { id: 10, topic: "Ánh xạ", term: "Hạt nhân (kernel)", def: "Tập các vector v sao cho T(v) = 0. Số chiều hạt nhân = nullity." },
    { id: 11, topic: "Ánh xạ", term: "Ảnh (image)", def: "Tập các giá trị T(v) với mọi v; chính là không gian cột của ma trận biểu diễn." },
    { id: 12, topic: "Trị riêng", term: "Trị riêng (eigenvalue)", def: "Số λ sao cho tồn tại vector khác 0 thoả Av = λv. Là nghiệm của det(A − λI) = 0." },
    { id: 13, topic: "Trị riêng", term: "Vector riêng", def: "Vector khác 0 mà dưới phép biến đổi chỉ bị co giãn, không đổi hướng: Av = λv." },
    { id: 14, topic: "Trị riêng", term: "Chéo hoá", def: "Biểu diễn A = PDP⁻¹ với D chéo; thực hiện được khi A có đủ vector riêng độc lập tuyến tính." }
  ],

  activity: [
    { time: "2026-11-22 09:15", text: "TS. Lê Minh Anh giao bài tập “Khử Gauss nâng cao”" },
    { time: "2026-11-21 14:02", text: "Ngô Gia Huy nộp bài “Tự luận: Cơ sở & chiều” (chờ chấm)" },
    { time: "2026-11-20 16:40", text: "Chấm xong bài tự luận của Vũ Ngọc Chinh — 7.0/10" },
    { time: "2026-11-19 10:05", text: "TS. Lê Minh Anh trả lời câu hỏi Q&A #2" },
    { time: "2026-11-18 20:30", text: "Vũ Ngọc Chinh nộp đề kiểm tra giữa kỳ" },
    { time: "2026-11-16 08:12", text: "Đỗ Thu Hà hoàn thành bài giảng “Không gian vector”" }
  ]
};
