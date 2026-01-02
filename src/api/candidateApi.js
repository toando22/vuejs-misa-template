import MOCK_DB from '@/data/db';

const STORAGE_KEY = 'MISA_CANDIDATES';

// Hàm helper nội bộ để lấy data từ LocalStorage hoặc Mock
const getLocalData = () => {
  const json = localStorage.getItem(STORAGE_KEY);
  if (json) {
    return JSON.parse(json);
  }
  // Nếu chưa có trong storage, lấy từ Mock và lưu lại
  localStorage.setItem(STORAGE_KEY, JSON.stringify(MOCK_DB));
  return MOCK_DB;
};

// Hàm helper lưu data
const saveLocalData = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export default {
  /**
   * Lấy danh sách ứng viên có phân trang (Giả lập gọi Server)
   * @param {Number} pageIndex Trang hiện tại (1, 2, 3...)
   * @param {Number} pageSize Số bản ghi trên trang
   */
  getCandidates(pageIndex = 1, pageSize = 25, search = '') {
    return new Promise((resolve) => {
      setTimeout(() => { // Giả lập độ trễ mạng 300ms
        let candidates = getLocalData();

        // 1. Xử lý tìm kiếm (Nếu có)
        if (search) {
            search = search.toLowerCase();
            candidates = candidates.filter(c => 
                c.CandidateName.toLowerCase().includes(search) || 
                c.Mobile.includes(search) ||
                c.Email.toLowerCase().includes(search)
            );
        }

        // 2. Tính toán phân trang
        const totalRecords = candidates.length;
        const startIndex = (pageIndex - 1) * pageSize;
        const endIndex = startIndex + pageSize;
        const data = candidates.slice(startIndex, endIndex);

        resolve({
          data: data,
          total: totalRecords
        });
      }, 300);
    });
  },

  /**
   * Thêm mới ứng viên
   * @param {Object} candidate Dữ liệu ứng viên
   */
  createCandidate(candidate) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const candidates = getLocalData();
        
        // Tạo ID mới giả lập
        const newRecord = {
            ...candidate,
            CandidateID: Date.now(),
            ApplyDate: new Date().toISOString(),
            CandidateStatusName: "Mới ứng tuyển"
        };

        // Thêm vào đầu danh sách
        candidates.unshift(newRecord);
        saveLocalData(candidates);

        resolve(newRecord);
      }, 300);
    });
  }
};