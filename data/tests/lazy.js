/* Đề nạp khi cần (không nạp lúc mở trang để trang nhẹ). App gọi TOEIC.ensureTest(id) khi người học mở đề.
   Thêm đề full mới: thêm mục vào đây (files theo thứ tự, file ghép đề cuối cùng) thay vì thêm thẻ <script> vào index.html.
   Số câu n/nL/nR dùng để hiện danh sách đề khi chưa nạp – chạy lại tools (validate.js nạp cả các file này). */
TOEIC.LAZY = {
  "full1": {
    "title": "Thi thử đầy đủ số 1",
    "kind": "full",
    "n": 200,
    "nL": 100,
    "nR": 100,
    "timing": {
      "L": 2700,
      "R": 4500
    },
    "files": [
      "data/tests/full1-p12.js",
      "data/tests/full1-p3.js",
      "data/tests/full1-p4.js",
      "data/tests/full1-p56.js",
      "data/tests/full1-p7.js",
      "data/tests/full1.js"
    ]
  },
  "full2": {
    "title": "Thi thử đầy đủ số 2",
    "kind": "full",
    "n": 200,
    "nL": 100,
    "nR": 100,
    "timing": {
      "L": 2700,
      "R": 4500
    },
    "files": [
      "data/tests/full2-p12.js",
      "data/tests/full2-p3.js",
      "data/tests/full2-p4.js",
      "data/tests/full2-p56.js",
      "data/tests/full2-p7.js",
      "data/tests/full2.js"
    ]
  }
};
