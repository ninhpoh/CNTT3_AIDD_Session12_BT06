// So sánh và xếp danh sách việc.

// Hạn sớm trước; chưa có hạn xếp cuối; cùng hạn thì số việc nhỏ trước.
function compareByDue(a, b) {
  const aHasDue = a.due_date != null;
  const bHasDue = b.due_date != null;
  if (aHasDue !== bHasDue) return aHasDue ? -1 : 1;
  if (!aHasDue) return a.id - b.id;
  return a.due_date.localeCompare(b.due_date) || a.id - b.id;
}

// "due_date" -> { key: "due_date", desc: false }; "-due_date" -> desc true; "title"; giá trị khác -> null.
function parseSort(value) {
  if (value === 'due_date') return { key: 'due_date', desc: false };
  if (value === '-due_date') return { key: 'due_date', desc: true };
  if (value === 'title') return { key: 'title', desc: false };
  return null;
}

// Tên theo thứ tự chữ cái tiếng Việt; cùng tên thì số việc nhỏ trước.
function compareByTitle(a, b) {
  return a.title.localeCompare(b.title, 'vi') || a.id - b.id;
}

module.exports = { compareByDue, parseSort, compareByTitle };
