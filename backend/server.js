// backend/server.js

import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { tinhDiemHocLuc, tinhDiemHocLucDoiTuong6 } from './tinhHocLuc.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json());

/**
 * Tính điểm học lực
 * - Nếu body.doiTuong === "6": dùng dữ liệu 6 môn/năm + CCTA để tính học lực thang 100
 * - Ngược lại: giữ logic cũ (diem10, diem11, diem12, diemTN)
 */
app.post('/api/tinh-diem-hoc-luc', (req, res) => {
  try {
    const { doiTuong } = req.body || {};

    if (doiTuong === '6') {
      const { tb10, tb11, tb12, ccta } = req.body || {};

      // Validate cơ bản
      if (!Array.isArray(tb10) || !Array.isArray(tb11) || !Array.isArray(tb12)) {
        return res.status(400).json({ error: 'Thiếu hoặc sai định dạng tb10/tb11/tb12 (phải là mảng 6 phần tử).' });
      }
      if (tb10.length !== 6 || tb11.length !== 6 || tb12.length !== 6) {
        return res.status(400).json({ error: 'Mỗi năm phải có đúng 6 điểm.' });
      }

      // Chuyển chuỗi -> số, kiểm tra NaN
      const toNums = (arr) => arr.map((x) => (x === '' || x === null || x === undefined ? 0 : Number(x)));
      const _tb10 = toNums(tb10);
      const _tb11 = toNums(tb11);
      const _tb12 = toNums(tb12);

      if ([..._tb10, ..._tb11, ..._tb12].some((x) => Number.isNaN(x))) {
        return res.status(400).json({ error: 'Điểm phải là số (0–10).' });
      }

      const diemHocLuc = tinhDiemHocLucDoiTuong6({
        tb10: _tb10,
        tb11: _tb11,
        tb12: _tb12,
        ccta: ccta === 'co' ? 'co' : 'khong',
      });

      return res.json({ doiTuong: '6', diemHocLuc });
    }

    // --------- Nhánh cũ (backward-compatible) ----------
    const { diem10, diem11, diem12, diemTN } = req.body || {};
    if ([diem10, diem11, diem12, diemTN].some((v) => v === undefined || v === null || isNaN(Number(v)))) {
      return res.status(400).json({ error: 'Invalid input cho nhánh cũ (diem10/diem11/diem12/diemTN).' });
    }

    const ketQua = tinhDiemHocLuc(Number(diem10), Number(diem11), Number(diem12), Number(diemTN));
    res.json({ diemHocLuc: ketQua });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Lỗi máy chủ khi tính điểm học lực.' });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server đang chạy tại http://localhost:${PORT}`);
});
