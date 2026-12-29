// Test cho foldText (Task 1 của plan docs/plans/search-and-filter.md).
const test = require('node:test');
const assert = require('node:assert/strict');
const { foldText } = require('../src/utils/text');

test('foldText: bỏ hoa thường, bỏ dấu, bỏ khoảng trắng thừa (tiêu chí 2, 3, 5)', () => {
  assert.equal(foldText('  ĐĂNG   Nhập '), 'dang nhap');
});

test('foldText: đổi riêng đ, Đ thành d (tiêu chí 4)', () => {
  assert.equal(foldText('Đặt phòng họp'), 'dat phong hop');
});

test('foldText: chỉ có khoảng trắng thì ra chuỗi rỗng (tiêu chí 6)', () => {
  assert.equal(foldText('   '), '');
});

test('foldText: không phải chuỗi thì ra chuỗi rỗng', () => {
  assert.equal(foldText(undefined), '');
});
