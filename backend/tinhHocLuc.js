// backend/tinhHocLuc.js

/**
 * Công thức:
 * Điểm xét tuyển = Điểm học lực + Điểm cộng + Điểm ưu tiên
 * Số môn mỗi năm có thể khác nhau (3–6 môn), tính TB theo số môn thực tế nhập
 */

// ================= Hàm tính cho Đối tượng 6 =================
export function tinhDiemHocLucDoiTuong6({ tb10, tb11, tb12, ccta, diemCong = 0, uuTien = 0, englishIndex = 5 }) {
  const ensureArray = (arr) => Array.isArray(arr) && arr.length >= 3 && arr.length <= 6;
  if (!ensureArray(tb10) || !ensureArray(tb11) || !ensureArray(tb12)) {
    throw new Error('Mỗi năm phải nhập từ 3 đến 6 điểm.');
  }

  // Nếu có CCTA, set điểm Tiếng Anh = 10
  const applyEnglish = (arr) => {
    const clone = [...arr];
    if (ccta === 'co' && clone.length > englishIndex) clone[englishIndex] = 10;
    return clone;
  };

  const avg = (xs) => {
    const filtered = xs.filter((x) => x !== '' && x !== null && x !== undefined);
    return filtered.reduce((s, x) => s + Number(x || 0), 0) / filtered.length;
  };

  const tbChung =
    (avg(applyEnglish(tb10)) + avg(applyEnglish(tb11)) + avg(applyEnglish(tb12))) / 3;

  const diemHocLuc = Number((tbChung * 10).toFixed(2));
  const diemXetTuyen = Number((diemHocLuc + Number(diemCong || 0) + Number(uuTien || 0)).toFixed(2));

  return { diemHocLuc, diemXetTuyen };
}

// ================= Hàm tính theo công thức cũ nhưng linh động số môn =================
export function tinhDiemHocLuc(diem10Arr, diem11Arr, diem12Arr, diemTNArr, diemCong = 0, uuTien = 0) {
  const avg = (xs) => {
    const filtered = xs.filter((x) => x !== '' && x !== null && x !== undefined);
    return filtered.reduce((s, x) => s + Number(x || 0), 0) / filtered.length;
  };

  const d10 = avg(diem10Arr);
  const d11 = avg(diem11Arr);
  const d12 = avg(diem12Arr);
  const diemTB = (d10 + d11 + d12) / 3;
  const diemHocTHPTQuyDoi = diemTB * 10;

  const diemTNTHPTQuyDoi = avg(diemTNArr) * 10;
    
  const diemHocLuc = Number((diemHocTHPTQuyDoi * 0.2 + diemTNTHPTQuyDoi * 0.8).toFixed(2));
  const diemXetTuyen = Number((diemHocLuc + Number(diemCong || 0) + Number(uuTien || 0)).toFixed(2));

  return { diemHocLuc, diemXetTuyen };
}
