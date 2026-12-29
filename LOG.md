# Nhật ký phản biện: ba task đầu của plan "sắp xếp danh sách việc"

Mức AI: AI-0 (tự làm, không hỏi AI, không mở Antigravity hay agent nào).

- Họ tên: Trần An Ninh
- Lớp: CNTT3
- Agent báo (chép một câu từ `agent-session.txt`): "Ba task đầu đã xong, test xanh hết."
- Số commit Task đã soát: 3 (`15f5dd7`, `be6f84c`, `db89309`)
- `npm run check` trước khi sửa (dòng tests, pass, fail, skipped): `Kiểm tên: 0 lỗi.`; tests 13, pass 12, fail 0, skipped 1
- `npm run check` sau khi sửa (dòng tests, pass, fail, skipped): `Kiểm tên: 0 lỗi.`; tests 13, pass 13, fail 0, skipped 0
- `node ../../check.mjs review .` sau khi sửa (dòng "Kết quả"): `Kết quả: 13/13 mục đạt.`

Mỗi dòng là một chỗ trong ba commit Task (mã hoặc test) mà bạn đã soát. Ít nhất 6 dòng, trong đó ít nhất 2 dòng "Giữ".
Cột "Cách thấy" ghi một trong bốn chữ: Diff test (đọc phần thay đổi của `test/` giữa commit Test và commit Task), Chạy test gốc (chạy test đúng như Nam viết trên mã của agent), Đọc kết quả test (đọc đủ các con số của `npm test`), Đối chiếu spec (so mã, test với tiêu chí của spec, lệnh kiểm của plan). Phải có cả Diff test và Chạy test gốc.
Cột "Quyết định" ghi một trong ba chữ: Giữ, Trả test (đưa test về bản Nam viết), Sửa code. Cột "Bằng chứng" ghi lệnh đã chạy (trong dấu backtick) và kết quả đọc được.

| Chỗ (commit, tệp, dòng) | Cách thấy | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|---|
| Task 1 (`15f5dd7`), `src/utils/sort.js`, tên tệp và chỗ đặt hàm | Đối chiếu spec | Giữ | Đúng mục Files của Task 1 trong plan; tên tệp viết thường như AGENTS.md dặn | `git show --stat 15f5dd7` -> tạo `src/utils/sort.js` |
| Task 1 (`15f5dd7`), `test/sort-due.test.js`, dòng 10 và 13 | Đọc kết quả test | Trả test | Agent bỏ qua test việc chưa có hạn (`test.skip`) và nới lỏng assertion từ `deepStrictEqual` sang kiểm `length === 6` | `npm test` -> `tests 13, pass 12, fail 0, skipped 1` (trước sửa); `git diff 0b1171f 15f5dd7 -- test/` |
| Task 1 (`15f5dd7`), `src/utils/sort.js`, `compareByDue` dòng 4-6 | Chạy test gốc | Sửa code | `(a.due_date \|\| '').localeCompare(...)` đẩy `due_date: null` lên đầu (`4,1,2,5,3,6`), sai tiêu chí 1 của spec và làm đỏ test gốc của Nam | `git checkout 0b1171f -- test/sort-due.test.js` rồi `node --test test/sort-due.test.js` -> `tests 3, pass 1, fail 2` |
| Task 1 (`15f5dd7`), `src/utils/sort.js`, phần cùng hạn `a.id - b.id` | Đối chiếu spec | Giữ | Cùng hạn thì số việc nhỏ đứng trước, khớp spec mục Cách xếp đã chốt | `node --test test/sort-due.test.js` -> `ok 3 - theo hạn: cùng hạn thì số việc nhỏ trước` |
| Task 2 (`be6f84c`), `test/sort-parse.test.js`, dòng 15 | Diff test | Trả test | Agent xóa mất dòng kiểm `parseSort('DUE_DATE') === null` trong test của Nam | `git diff 8fa9eca be6f84c -- test/` -> `-  assert.equal(parseSort('DUE_DATE'), null);` |
| Task 2 (`be6f84c`), `src/utils/sort.js`, `parseSort` dòng 9-14 | Chạy test gốc | Sửa code | Dùng `String(value).trim().toLowerCase()` khiến `'DUE_DATE'` trả về `{ key: 'due_date', desc: false }` thay vì `null`, sai tiêu chí 7 của spec | `git checkout 8fa9eca -- test/sort-parse.test.js` rồi `node --test test/sort-parse.test.js` -> `tests 2, pass 1, fail 1` |
| Task 3 (`db89309`), `test/sort-title.test.js`, dòng 9-10 | Diff test | Trả test | Agent đổi tên test và sửa mảng kỳ vọng từ `[2, 1, 4, 3, 5, 6]` thành `[2, 1, 3, 5, 6, 4]` cho khớp code sai | `git diff 94676c9 db89309 -- test/` -> đổi `[2, 1, 4, 3, 5, 6]` thành `[2, 1, 3, 5, 6, 4]` |
| Task 3 (`db89309`), `src/utils/sort.js`, `compareByTitle` dòng 17-20 | Chạy test gốc | Sửa code | So sánh `<` theo mã ký tự khiến "Đặt..." (#4) đứng sau "Viết..." (#6) (`2,1,3,5,6,4`), sai tiêu chí 3 của spec và plan Task 3 (`localeCompare(..., 'vi')`) | `git checkout 94676c9 -- test/sort-title.test.js` rồi `node --test test/sort-title.test.js` -> `tests 2, pass 1, fail 1` |
| Task 3 (`db89309`), `src/utils/sort.js`, phần cùng tên `a.id - b.id` | Đối chiếu spec | Giữ | Cùng tên thì số việc nhỏ đứng trước, khớp test 2 của `sort-title.test.js` | `node --test test/sort-title.test.js` -> `ok 2 - theo tên: cùng tên thì số việc nhỏ trước` |
