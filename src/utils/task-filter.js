// Đọc và kiểm tham số tìm kiếm, lọc cho GET /tasks.
const { parseId, parseFlag } = require('./input');
const { isValidDate } = require('./date');

const ALLOWED_PARAMS = new Set(['q', 'done', 'assignee_id', 'due_from', 'due_to']);

function parseTaskFilter(query) {
  for (const key of query.keys()) {
    if (!ALLOWED_PARAMS.has(key)) {
      return { error: `Tham số không hỗ trợ: ${key}. Dùng q, done, assignee_id, due_from, due_to.` };
    }
  }

  let done = null;
  if (query.has('done')) {
    const parsedDone = parseFlag(query.get('done'));
    if (parsedDone === undefined) {
      return { error: 'Tham số done chỉ nhận true hoặc false.' };
    }
    done = parsedDone;
  }

  let assigneeId = null;
  if (query.has('assignee_id')) {
    const parsedId = parseId(query.get('assignee_id'));
    if (parsedId === null) {
      return { error: 'assignee_id phải là số nguyên dương.' };
    }
    assigneeId = parsedId;
  }

  let dueFrom = null;
  if (query.has('due_from')) {
    const value = query.get('due_from');
    if (!isValidDate(value)) {
      return { error: 'due_from phải là ngày có thật, dạng YYYY-MM-DD.' };
    }
    dueFrom = value;
  }

  let dueTo = null;
  if (query.has('due_to')) {
    const value = query.get('due_to');
    if (!isValidDate(value)) {
      return { error: 'due_to phải là ngày có thật, dạng YYYY-MM-DD.' };
    }
    dueTo = value;
  }

  if (dueFrom !== null && dueTo !== null && dueFrom > dueTo) {
    return { error: 'due_from phải trước hoặc bằng due_to.' };
  }

  return {
    filter: {
      q: query.has('q') ? query.get('q') : '',
      done,
      assigneeId,
      dueFrom,
      dueTo,
    },
  };
}

module.exports = { parseTaskFilter };
