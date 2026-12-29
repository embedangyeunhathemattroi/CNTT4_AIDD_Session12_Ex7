// Test cho parseTaskFilter (Task 2 của plan docs/plans/search-and-filter.md).
const test = require('node:test');
const assert = require('node:assert/strict');
const { parseTaskFilter } = require('../src/utils/task-filter');

test('parseTaskFilter: tham số hợp lệ trả về filter đầy đủ (tiêu chí 8, 9)', () => {
  const result = parseTaskFilter(new URLSearchParams('assignee_id=3&due_from=2026-12-10'));
  assert.deepStrictEqual(result.filter, { q: '', done: null, assigneeId: 3, dueFrom: '2026-12-10', dueTo: null });
});

test('parseTaskFilter: assignee_id sai dạng thì có lỗi (tiêu chí 14)', () => {
  const result = parseTaskFilter(new URLSearchParams('assignee_id=abc'));
  assert.ok(result.error);
});

test('parseTaskFilter: due_from không phải ngày có thật thì có lỗi (tiêu chí 15)', () => {
  const result = parseTaskFilter(new URLSearchParams('due_from=2026-02-30'));
  assert.ok(result.error);
});

test('parseTaskFilter: due_from sau due_to thì có lỗi (tiêu chí 16)', () => {
  const result = parseTaskFilter(new URLSearchParams('due_from=2026-12-14&due_to=2026-12-10'));
  assert.ok(result.error);
});

test('parseTaskFilter: assignee_id rỗng thì có lỗi (tiêu chí 17)', () => {
  const result = parseTaskFilter(new URLSearchParams('assignee_id='));
  assert.ok(result.error);
});

test('parseTaskFilter: tham số lạ thì có lỗi dù đi kèm tham số đúng (tiêu chí 18)', () => {
  const result = parseTaskFilter(new URLSearchParams('q=x&assignee=3'));
  assert.ok(result.error);
});
