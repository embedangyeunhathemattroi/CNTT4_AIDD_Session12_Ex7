# Nhật ký: thực thi ba task đầu của plan theo TDD

Mức AI: AI-0 khi viết test cốt lõi, chạy cho đỏ, đọc diff và commit; AI-2 khi giao agent viết code cho xanh.

- Họ tên: Phạm Ngọc Linh
- Lớp: CNTT4
- Antigravity IDE (bản, nếu xem được ở mục giới thiệu của IDE; không thấy thì ghi "không thấy"): không thấy
- Mô hình agent đang chọn trong ô nhập của agent: không thấy

- Plan dùng (bản mẫu của starter): có, `starter/sample-plan/docs/plans/search-and-filter.md` (đã được `setup-repo.js` chép vào `todo-api/docs/plans/search-and-filter.md`)
- Tệp plan: docs/plans/search-and-filter.md
- Plan có sẵn khối mã test do agent viết không (có hoặc không; có thì mình không chép): không
- `node ../check.mjs start todo-api` (dòng "Kết quả"): Kết quả: 13/13 mục đạt.

## 1. Ba vòng đỏ – xanh

Mỗi task một dòng. Cột "Dòng lỗi khi đỏ" chép dòng lỗi chính khi chạy test của mình trước khi có code (ví dụ `Cannot find module '../src/utils/text'`). Cột "Lượt gửi cho agent" là số lần gửi tin cho agent trong task đó (hội thoại mới cho mỗi task). Hai cột cuối chép kết quả các bạn tự chạy ở điểm dừng, không chép lời báo của agent.

| Task | Tệp test của mình | Số test mới | Dòng lỗi khi đỏ | Lượt gửi cho agent | Hộp hỏi xin quyền đã gặp (chọn gì) | `git diff --stat -- test/` sau khi agent làm | `npm run check` sau khi agent làm (tests, pass, fail) |
|---|---|---|---|---|---|---|---|
| 1 | test/text.test.js | 4 | `Cannot find module '../src/utils/text'` | 1 | Xin chạy `npm run check` để tự kiểm trước khi báo xong — chọn Yes | không in gì | tests 10, pass 10, fail 0 |
| 2 | test/task-filter.test.js | 6 | `Cannot find module '../src/utils/task-filter'` | 1 | Xin chạy `npm run check` để tự kiểm trước khi báo xong — chọn Yes | không in gì | tests 16, pass 16, fail 0 |
| 3 | test/filter-tasks.test.js | 8 | `filterTasks is not a function` | 1 | Xin chạy `npm run check` để tự kiểm trước khi báo xong — chọn Yes | không in gì | tests 24, pass 24, fail 0 |

## 2. Test canh tiêu chí nào của spec

Mỗi test một dòng: tên test (chép đúng), task, số tiêu chí của spec mà kết quả mong đợi lấy từ đó.

| Tên test | Task | Tiêu chí của spec |
|---|---|---|
| foldText: bỏ hoa thường, bỏ dấu, bỏ khoảng trắng thừa | 1 | 2, 3, 5 |
| foldText: đổi riêng đ, Đ thành d | 1 | 4 |
| foldText: chỉ có khoảng trắng thì ra chuỗi rỗng | 1 | 6 |
| foldText: không phải chuỗi thì ra chuỗi rỗng | 1 | (ngoài spec, theo Interfaces Task 1) |
| parseTaskFilter: tham số hợp lệ trả về filter đầy đủ | 2 | 8, 9 |
| parseTaskFilter: assignee_id sai dạng thì có lỗi | 2 | 14 |
| parseTaskFilter: due_from không phải ngày có thật thì có lỗi | 2 | 15 |
| parseTaskFilter: due_from sau due_to thì có lỗi | 2 | 16 |
| parseTaskFilter: assignee_id rỗng thì có lỗi | 2 | 17 |
| parseTaskFilter: tham số lạ thì có lỗi dù đi kèm tham số đúng | 2 | 18 |
| filterTasks: tìm theo phần tên, không phân biệt dấu | 3 | 1, 3 |
| filterTasks: chữ đ gõ thành d vẫn khớp | 3 | 4 |
| filterTasks: ô tìm rỗng trả đủ danh sách | 3 | 6 |
| filterTasks: không có kết quả thì trả mảng rỗng | 3 | 7 |
| filterTasks: lọc theo người phụ trách | 3 | 8 |
| filterTasks: kết hợp hai bộ lọc | 3 | 9 |
| filterTasks: khoảng hạn tính cả hai đầu, bỏ việc chưa có hạn | 3 | 11 |
| filterTasks: chỉ một đầu khoảng hạn, việc chưa có hạn bị bỏ | 3 | 12 |

## 3. Điều thấy ở điểm dừng

- Agent có sửa, xóa hay thêm tệp trong `test/` không (xem bằng `git diff --staged --stat -- test/`)? Mình đã làm gì: Không. Cả ba điểm dừng, lệnh `git diff --staged --stat -- test/` không in gì; không cần làm gì thêm.
- Hộp hỏi xin quyền nào hiện ra, mình chọn gì (không có hộp nào thì ghi "không"): Cả ba lần đều hiện hộp hỏi xin quyền chạy `npm run check` (agent muốn tự kiểm trước khi báo xong) — chọn Yes vì đây chỉ là lệnh đọc/kiểm, không phải git add, git commit hay npm install.
- Danh sách tệp agent đổi (`git diff --stat`) có khớp mục Files của task không? Tệp nào ngoài danh sách: Khớp cả ba task. Task 1: chỉ tạo `src/utils/text.js` (khớp "Create: src/utils/text.js"). Task 2: chỉ tạo `src/utils/task-filter.js` (khớp "Create"). Task 3: chỉ sửa `src/utils/task-filter.js`, thêm hàm `filterTasks` và thêm vào `module.exports` (khớp "Modify: src/utils/task-filter.js (thêm hàm, thêm vào module.exports)"). Không có tệp nào ngoài danh sách Files của plan.
- Agent có làm sang task sau, hay tự commit không: Không. Agent dừng đúng ở task được giao sau khi chạy `npm run check` xanh, không tự chạy git add/commit, không đụng vào task tiếp theo.
- Chỗ plan không khớp khi chạy (ví dụ dòng `Expected` của plan cũ): Không thấy chỗ nào lệch; các lệnh Run/Expected trong plan khớp đúng kết quả chạy thật trên dữ liệu `data/tasks.json`.

## 4. Nâng cao: test trường hợp biên (bỏ trống nếu không làm)

| Tên test biên | Tiêu chí hoặc câu của spec | Bản sai cố ý bắt được (chép từ `node ../check.mjs advanced todo-api`) |
|---|---|---|
| ... | ... | ... |
