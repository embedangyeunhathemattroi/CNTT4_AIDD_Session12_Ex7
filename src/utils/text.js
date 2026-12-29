// Chuẩn hóa chữ tiếng Việt để tìm kiếm không phân biệt hoa thường, dấu, đ/Đ.
const { cleanTitle } = require('./input');

// "  ĐĂNG   Nhập " -> "dang nhap"; rỗng, chỉ khoảng trắng hay không phải chuỗi -> "".
function foldText(text) {
  const cleaned = cleanTitle(text);
  if (cleaned === null) return '';
  return cleaned
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase();
}

module.exports = { foldText };
