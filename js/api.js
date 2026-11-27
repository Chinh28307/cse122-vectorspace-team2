/* VectorSpace — mock API trên localStorage (thay cho JSON Server) */
(function () {
  const VS = (window.VS = window.VS || {});
  const DB_KEY = "vs_db_v1";
  const SESS_KEY = "vs_session_v1";

  const clone = (o) => JSON.parse(JSON.stringify(o));
  VS.sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  VS.store = {
    db: null,
    init() {
      if (this.db) return this.db;
      try {
        const raw = localStorage.getItem(DB_KEY);
        this.db = raw ? JSON.parse(raw) : clone(window.VS_SEED);
      } catch (e) {
        this.db = clone(window.VS_SEED);
      }
      return this.db;
    },
    save() {
      try { localStorage.setItem(DB_KEY, JSON.stringify(this.db)); } catch (e) { /* quota */ }
    },
    reset() {
      this.db = clone(window.VS_SEED);
      this.save();
    }
  };
  VS.db = () => VS.store.init();
  VS.save = () => VS.store.save();

  const BACKUP_FORMAT = "vectorspace-backup";
  const BACKUP_VERSION = 1;
  const BACKUP_COLLECTIONS = ["users", "courses", "chapters", "lessons", "assignments", "exams", "questions", "submissions", "qa", "notifications", "flashcards", "activity"];
  const ID_COLLECTIONS = BACKUP_COLLECTIONS.filter((name) => name !== "activity");
  const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  const isId = (value) => Number.isInteger(value) && value > 0;
  const isNumber = (value) => typeof value === "number" && Number.isFinite(value);
  const invalid = (message) => { throw new Error("Dữ liệu không hợp lệ: " + message); };
  const requireString = (record, key, label, allowEmpty = true) => {
    if (typeof record[key] !== "string" || (!allowEmpty && !record[key].trim())) invalid(`${label} thiếu trường ${key}.`);
  };
  const requireIds = (record, key, label) => {
    if (!Array.isArray(record[key]) || record[key].some((id) => !isId(id))) invalid(`${label} có danh sách ${key} không hợp lệ.`);
  };
  const safeHref = (value) => {
    const href = String(value || "").trim();
    if (!href || href.startsWith("#") || href.startsWith("?")) return true;
    try {
      const url = new URL(href, location.href);
      return ["http:", "https:", "file:"].includes(url.protocol);
    } catch (e) {
      return false;
    }
  };
  const sanitizeLessonHtml = (value) => {
    const allowed = new Set(["a", "blockquote", "br", "code", "div", "em", "h2", "h3", "h4", "hr", "i", "li", "ol", "p", "pre", "s", "span", "strong", "sub", "sup", "table", "tbody", "td", "th", "thead", "tr", "u", "ul"]);
    const forbidden = new Set(["script", "style", "iframe", "object", "embed", "svg", "math", "template", "noscript", "form", "input", "button", "textarea", "select"]);
    const doc = new DOMParser().parseFromString(value, "text/html");
    doc.body.querySelectorAll([...forbidden].join(",")).forEach((el) => el.remove());
    doc.body.querySelectorAll("*").forEach((el) => {
      const tag = el.tagName.toLowerCase();
      if (!allowed.has(tag)) {
        el.replaceWith(...el.childNodes);
        return;
      }
      [...el.attributes].forEach((attr) => {
        const name = attr.name.toLowerCase();
        const keep = name === "class" || (["td", "th"].includes(tag) && ["colspan", "rowspan"].includes(name)) || (tag === "a" && name === "href" && safeHref(attr.value));
        if (!keep) el.removeAttribute(attr.name);
      });
      if (tag === "a" && el.hasAttribute("href")) el.setAttribute("rel", "noopener noreferrer");
    });
    return doc.body.innerHTML;
  };
  const validateBackupData = (data) => {
    if (!isObject(data) || !isObject(data.meta)) invalid("thiếu metadata.");
    BACKUP_COLLECTIONS.forEach((name) => {
      if (!Array.isArray(data[name])) invalid(`thiếu danh sách ${name}.`);
      data[name].forEach((record, index) => {
        if (!isObject(record)) invalid(`bản ghi ${name}[${index}] phải là một đối tượng.`);
      });
    });
    ID_COLLECTIONS.forEach((name) => {
      const ids = new Set();
      data[name].forEach((record, index) => {
        if (!isId(record.id)) invalid(`${name}[${index}] có ID không hợp lệ.`);
        if (ids.has(record.id)) invalid(`${name} có ID trùng lặp ${record.id}.`);
        ids.add(record.id);
      });
    });
    if (!data.users.length) invalid("cần ít nhất một người dùng.");
    data.users.forEach((user, i) => {
      const label = `người dùng ${i + 1}`;
      requireString(user, "name", label, false);
      requireString(user, "email", label, false);
      requireString(user, "password", label);
      requireString(user, "role", label, false);
      requireString(user, "status", label, false);
      if (!["student", "teacher", "admin"].includes(user.role)) invalid(`${label} có vai trò không hỗ trợ.`);
      if (!["active", "pending", "locked", "rejected"].includes(user.status)) invalid(`${label} có trạng thái không hỗ trợ.`);
      requireIds(user, "completedLessons", label);
    });
    data.courses.forEach((course, i) => {
      requireString(course, "code", `khóa học ${i + 1}`, false);
      requireString(course, "title", `khóa học ${i + 1}`, false);
      requireString(course, "summary", `khóa học ${i + 1}`);
      requireString(course, "status", `khóa học ${i + 1}`, false);
    });
    data.chapters.forEach((chapter, i) => {
      requireString(chapter, "title", `chương ${i + 1}`, false);
      if (!isId(chapter.courseId) || !isNumber(chapter.order)) invalid(`chương ${i + 1} thiếu khóa học hoặc thứ tự.`);
    });
    data.lessons.forEach((lesson, i) => {
      const label = `bài giảng ${i + 1}`;
      requireString(lesson, "title", label, false);
      requireString(lesson, "summary", label);
      requireString(lesson, "content", label);
      requireString(lesson, "status", label, false);
      if (!isId(lesson.courseId) || (lesson.chapterId !== null && !isId(lesson.chapterId)) || !isNumber(lesson.order)) invalid(`${label} thiếu khóa học, chương hoặc thứ tự.`);
      if (!Array.isArray(lesson.objectives) || lesson.objectives.some((item) => typeof item !== "string")) invalid(`${label} có mục tiêu học tập không hợp lệ.`);
    });
    data.assignments.forEach((item, i) => {
      requireString(item, "title", `bài tập ${i + 1}`, false);
      requireString(item, "type", `bài tập ${i + 1}`, false);
      requireString(item, "status", `bài tập ${i + 1}`, false);
      requireIds(item, "questionIds", `bài tập ${i + 1}`);
    });
    data.exams.forEach((item, i) => {
      requireString(item, "title", `đề thi ${i + 1}`, false);
      requireString(item, "description", `đề thi ${i + 1}`);
      requireString(item, "status", `đề thi ${i + 1}`, false);
      requireIds(item, "questionIds", `đề thi ${i + 1}`);
      if (!isId(item.courseId) || !isNumber(item.minutes) || item.minutes <= 0) invalid(`đề thi ${i + 1} có thời lượng không hợp lệ.`);
    });
    data.questions.forEach((question, i) => {
      const label = `câu hỏi ${i + 1}`;
      requireString(question, "content", label, false);
      requireString(question, "type", label, false);
      requireString(question, "difficulty", label, false);
      if (question.type === "mcq") {
        if (!Array.isArray(question.options) || question.options.length < 2 || question.options.some((option) => typeof option !== "string")) invalid(`${label} có lựa chọn không hợp lệ.`);
        if (!Number.isInteger(question.answer) || question.answer < 0 || question.answer >= question.options.length) invalid(`${label} có đáp án không hợp lệ.`);
      } else if (question.type === "essay") {
        if (!Array.isArray(question.hints) || question.hints.some((hint) => typeof hint !== "string")) invalid(`${label} có gợi ý không hợp lệ.`);
        requireString(question, "solution", label);
      } else {
        invalid(`${label} có loại không hỗ trợ.`);
      }
    });
    data.submissions.forEach((submission, i) => {
      const label = `bài nộp ${i + 1}`;
      requireString(submission, "title", label, false);
      requireString(submission, "kind", label, false);
      requireString(submission, "status", label, false);
      requireString(submission, "submittedAt", label, false);
      if (submission.feedback !== undefined) requireString(submission, "feedback", label);
      if (submission.essayText !== undefined) requireString(submission, "essayText", label);
      if (!isId(submission.studentId) || !isId(submission.refId) || !isNumber(submission.maxScore)) invalid(`${label} thiếu thông tin sinh viên, bài tập hoặc điểm tối đa.`);
      if (submission.score !== null && !isNumber(submission.score)) invalid(`${label} có điểm không hợp lệ.`);
      if (submission.answers !== undefined && !isObject(submission.answers)) invalid(`${label} có câu trả lời không hợp lệ.`);
    });
    data.qa.forEach((question, i) => {
      const label = `câu hỏi Q&A ${i + 1}`;
      requireString(question, "title", label, false);
      requireString(question, "body", label, false);
      if (!isId(question.authorId) || !Array.isArray(question.tags) || question.tags.some((tag) => typeof tag !== "string") || !Array.isArray(question.answers)) invalid(`${label} thiếu thông tin tác giả, thẻ hoặc câu trả lời.`);
      question.answers.forEach((answer, j) => {
        requireString(answer, "body", `câu trả lời ${j + 1} của ${label}`, false);
        if (!isId(answer.id) || !isId(answer.authorId) || !isNumber(answer.votes)) invalid(`câu trả lời ${j + 1} của ${label} không hợp lệ.`);
      });
    });
    data.notifications.forEach((notification, i) => {
      requireString(notification, "title", `thông báo ${i + 1}`, false);
      requireString(notification, "body", `thông báo ${i + 1}`);
      requireString(notification, "href", `thông báo ${i + 1}`);
      if (!safeHref(notification.href)) invalid(`thông báo ${i + 1} có liên kết không an toàn.`);
    });
    data.flashcards.forEach((card, i) => {
      requireString(card, "term", `flashcard ${i + 1}`, false);
      requireString(card, "def", `flashcard ${i + 1}`, false);
    });
    data.activity.forEach((item, i) => {
      requireString(item, "time", `hoạt động ${i + 1}`, false);
      requireString(item, "text", `hoạt động ${i + 1}`, false);
    });
    return data;
  };
  const normalizeBackupData = (data) => {
    const next = clone(validateBackupData(data));
    next.lessons.forEach((lesson) => { lesson.content = sanitizeLessonHtml(lesson.content); });
    return next;
  };

  VS.backup = {
    MAX_BYTES: 5 * 1024 * 1024,
    create() {
      const data = clone(VS.db());
      return {
        app: "VectorSpace",
        format: BACKUP_FORMAT,
        version: BACKUP_VERSION,
        exportedAt: new Date().toISOString(),
        counts: Object.fromEntries(BACKUP_COLLECTIONS.map((name) => [name, data[name].length])),
        data
      };
    },
    parse(text) {
      let root;
      try { root = JSON.parse(text); } catch (e) { throw new Error("Tệp không phải JSON hợp lệ."); }
      if (isObject(root) && root.format === BACKUP_FORMAT) {
        if (root.version !== BACKUP_VERSION) throw new Error(`Phiên bản bản sao lưu ${root.version} không được hỗ trợ.`);
        if (!isObject(root.data)) invalid("thiếu dữ liệu bên trong bản sao lưu.");
        return { data: normalizeBackupData(root.data), exportedAt: typeof root.exportedAt === "string" ? root.exportedAt : "" };
      }
      return { data: normalizeBackupData(root), exportedAt: "" };
    },
    import(data) {
      const next = normalizeBackupData(data);
      try {
        localStorage.setItem(DB_KEY, JSON.stringify(next));
      } catch (e) {
        throw new Error("Không thể lưu dữ liệu. Trình duyệt có thể đã hết dung lượng lưu trữ.");
      }
      VS.store.db = next;
      return next;
    }
  };

  VS.uid = (coll) => {
    const arr = VS.db()[coll] || [];
    return arr.reduce((m, x) => Math.max(m, Number(x.id) || 0), 0) + 1;
  };
  VS.now = () => {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  };
  VS.today = () => VS.now().slice(0, 10);

  /* ---------- Phiên đăng nhập ---------- */
  VS.session = {
    get() {
      try { return JSON.parse(localStorage.getItem(SESS_KEY)); } catch (e) { return null; }
    },
    set(u) {
      const s = { id: u.id, name: u.name, email: u.email, role: u.role, loginAt: new Date().toISOString() };
      localStorage.setItem(SESS_KEY, JSON.stringify(s));
      return s;
    },
    clear() { localStorage.removeItem(SESS_KEY); },
    async login(email, password) {
      await VS.sleep(550);
      const u = VS.db().users.find((x) => x.email.toLowerCase() === String(email).trim().toLowerCase());
      if (!u || u.password !== password) throw new Error("Email hoặc mật khẩu không đúng.");
      if (u.status === "pending") throw new Error("Tài khoản đang chờ quản trị viên duyệt.");
      if (u.status === "rejected") throw new Error("Tài khoản đã bị từ chối. Vui lòng liên hệ quản trị viên.");
      if (u.status === "locked") throw new Error("Tài khoản đã bị khoá. Vui lòng liên hệ quản trị viên.");
      return VS.session.set(u);
    }
  };
  VS.user = () => {
    const s = VS.session.get();
    if (!s) return null;
    return VS.db().users.find((x) => x.id === s.id) || null;
  };

  /* ---------- Hằng số nhãn ---------- */
  VS.ROLE = { student: "Sinh viên", teacher: "Giảng viên", admin: "Quản trị viên" };
  VS.STATUS = {
    active: ["Hoạt động", "ok"], pending: ["Chờ duyệt", "warn"], locked: ["Đã khoá", "danger"],
    rejected: ["Bị từ chối", "danger"], cancelled: ["Đã huỷ", "muted"], pendingGrade: ["Chờ chấm", "info"],
    archived: ["Lưu trữ", "muted"], draft: ["Bản nháp", "warn"], published: ["Đã xuất bản", "ok"],
    open: ["Đang mở", "ok"], closed: ["Đã đóng", "muted"],
    graded: ["Đã chấm", "ok"], submitted: ["Đã nộp", "info"],
    trac_nghiem: ["Trắc nghiệm", "info"], tu_luan: ["Tự luận", "accent"],
    de: ["Dễ", "ok"], trung_binh: ["Trung bình", "warn"], kho: ["Khó", "danger"]
  };
  VS.label = (key) => (VS.STATUS[key] ? VS.STATUS[key][0] : key);
  VS.badge = (key) => {
    const s = VS.STATUS[key];
    if (!s) return `<span class="badge">${key}</span>`;
    return `<span class="badge badge-${s[1]}">${s[0]}</span>`;
  };
})();
