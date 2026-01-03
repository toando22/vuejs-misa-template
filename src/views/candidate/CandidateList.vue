<script setup>
import { ref, onMounted, watch } from 'vue'
import candidateApi from '@/api/candidateApi' // Import API
import { formatDate } from '@/utils/format' // Import hàm format ngày
import CandidateDetail from './CandidateDetail.vue'
import MsButton from '@/components/base/ms-button/MsButton.vue'
// 1. Khai báo các biến dữ liệu (State)
const candidates = ref([]) // Danh sách ứng viên
const totalRecords = ref(0) // Tổng số bản ghi
const isLoading = ref(false) // Trạng thái đang tải
const isShowForm = ref(false)

// 2. Các biến cho phân trang & tìm kiếm
const currentPage = ref(1) // Trang hiện tại
const pageSize = ref(25) // Số bản ghi/trang
const searchText = ref('') // Từ khóa tìm kiếm
const isShowPageSize = ref(false) // Ẩn/Hiện dropdown chọn trang

// 3. Hàm gọi API lấy dữ liệu
const loadData = async () => {
  isLoading.value = true
  try {
    // Gọi API lấy dữ liệu theo trang và từ khóa
    const res = await candidateApi.getCandidates(
      currentPage.value,
      pageSize.value,
      searchText.value,
    )
    candidates.value = res.data
    totalRecords.value = res.total
  } catch (error) {
    console.error('Lỗi tải dữ liệu:', error)
  } finally {
    isLoading.value = false
  }
}

// 4. Các hàm xử lý sự kiện phân trang
const nextPage = () => {
  if (currentPage.value * pageSize.value < totalRecords.value) {
    currentPage.value++
  }
}

const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
  }
}

const changePageSize = (size) => {
  pageSize.value = size
  currentPage.value = 1 // Reset về trang 1
  isShowPageSize.value = false // Đóng dropdown
}

// 5. Lifecycle: Chạy khi trang vừa mở
onMounted(() => {
  loadData()

  // Đóng dropdown khi click ra ngoài
  document.addEventListener('click', (e) => {
    const selectBox = document.querySelector('.per-page-select')
    if (selectBox && !selectBox.contains(e.target)) {
      isShowPageSize.value = false
    }
  })
})

// 6. Tự động load lại khi đổi trang hoặc số bản ghi
watch([currentPage, pageSize], () => {
  loadData()
})

// Mở form thêm mới
const openAddForm = () => {
  isShowForm.value = true
}

// Xử lý sau khi lưu thành công (reload dữ liệu)
const handleSaveSuccess = () => {
  currentPage.value = 1
  loadData()
}
</script>
<template>
  <!--Main content-->
  <div class="main-content center flex display-flex flex-direction-column">
    <div class="main-content-list display-flex flex-direction-column">
      <!--Page content-->
      <div class="page-content">
        <div class="page-content-left display-flex align-items-center">Ứng viên</div>
        <div class="page-content-right flex justify-flex-end">
          <div class="btn-add" @click="openAddForm">
            <div class="btn-add-main">
              <div class="icon icon-sb-add icon-white"></div>
              <div class="title-add">Thêm ứng viên</div>
            </div>

            <div class="btn-add-arrow">
              <div class="icon sidebar-icon icon-sb-down icon-white"></div>
            </div>
          </div>
        </div>
      </div>

      <!--Table content-->
      <div class="table-content">
        <div class="table-content-wrapper">
          <div class="candidate-wrapper-content">
            <!-- Table top -->
            <div class="table-top">
              <div class="table-top-content">
                <div class="toolbar-grid-default">
                  <div class="table-top-left search-on-tab-can">
                    <div class="search-grid">
                      <div class="search-icon">
                        <div
                          class="dx-icon icon-sb-aisearch flex display-flex align-items-center justify-space-center"
                        ></div>
                        <div class="icon-sb-start"></div>
                      </div>
                      <div class="dx-texteditor-input-container">
                        <input
                          autocomplete="off"
                          type="search"
                          spellcheck="false"
                          tabindex="0"
                          role="textbox"
                          class="header-search-input"
                          placeholder="Tìm kiếm hoặc nhờ AI trợ giúp"
                          v-model="searchText"
                          @keydown.enter="loadData"
                        />
                      </div>
                    </div>
                  </div>

                  <div class="table-top-right flex-m gap-8">
                    <div class="icons display-flex gap-12">
                      <div class="btn-square">
                        <div class="icon icon-sb-filter"></div>
                      </div>

                      <div class="btn-square">
                        <div class="icon icon-sb-export"></div>
                      </div>

                      <div class="btn-square">
                        <div class="icon icon-sb-history"></div>
                      </div>

                      <div class="btn-square">
                        <div class="icon icon-sb-setting_temporary"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Table wrapper -->
            <div class="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th class="col-check">
                      <span class="icon icon-sb-checkbox"></span>
                    </th>
                    <th class="col-name">Họ và tên</th>
                    <th class="col-email">Email</th>
                    <th class="col-phone">Số điện thoại</th>
                    <th class="col-recruiment-campain">Chiến dịch tuyển dụng</th>
                    <th class="col-recruiment-position">Vị trí tuyển dụng</th>
                    <th class="col-recruiment-news">Tin tuyển dụng</th>
                    <th class="col-recruiment-loop">Vòng tuyển dụng</th>
                    <th class="col-reviews">Đánh giá</th>
                    <th class="col-date-apply">Ngày ứng tuyển</th>
                    <th class="col-candidate-resource">Nguồn ứng viên</th>
                    <th class="col-training-level">Trình độ đào tạo</th>
                    <th class="col-training-place">Nơi đào tạo</th>
                    <th class="col-major">Chuyên ngành</th>
                    <th class="col-working-recent">Nơi làm việc gần đây</th>
                    <th class="col-candidate-mining"></th>
                    <th class="col-unit-use">Đơn vị sử dụng</th>
                    <th class="col-fit">Phù hợp với chân dung</th>
                    <th class="col-area">Khu vực</th>
                    <th class="col-introducer">Người giới thiệu</th>
                    <th class="col-info-accept">Thông tin tiếp nhận</th>
                    <th class="col-talent">Thuộc kho tiềm năng</th>
                    <th class="col-label">Thẻ</th>
                    <th class="col-status">Trạng thái</th>
                    <th class="col-sex">Giới tính</th>
                    <th class="col-dob">Ngày sinh</th>
                    <th class="col-address">Địa chỉ</th>
                    <th class="col-remove-reason">Lý do loại</th>
                    <th class="col-collaborator">Cộng tác viên</th>
                    <th class="coldate-accept">Ngày tiếp nhận</th>
                    <th class="col-status-invite">Trạng thái mời nhận việc</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-if="isLoading">
                    <td colspan="10" style="text-align: center; padding: 20px">
                      Đang tải dữ liệu...
                    </td>
                  </tr>

                  <tr v-else-if="candidates.length === 0">
                    <td colspan="10" style="text-align: center; padding: 20px">Không có dữ liệu</td>
                  </tr>

                  <tr v-for="(item, index) in candidates" :key="item.CandidateID" v-else>
                    <td class="col-check"><input type="checkbox" /></td>
                    <td class="col-name">{{ item.CandidateName }}</td>
                    <td class="col-email" :title="item.Email">{{ item.Email }}</td>
                    <td class="col-phone">{{ item.Mobile }}</td>
                    <td class="col-recruiment-campain">{{ item.RecruitmentCampaignName }}</td>
                    <td class="col-recruiment-position">{{ item.JobPositionName }}</td>
                    <td class="col-recruiment-news">{{ item.RecruitmentNewsName }}</td>
                    <td class="col-recruiment-loop">{{ item.RecruitmentRoundName }}</td>
                    <td class="col-reviews">{{ item.ReviewStatus }}</td>
                    <td class="col-date-apply">{{ formatDate(item.ApplyDate) }}</td>

                    <td class="col-candidate-resource">{{ item.Source }}</td>
                    <td class="col-training-level">{{ item.Degree }}</td>
                    <td class="col-training-place">{{ item.School }}</td>
                    <td class="col-major">{{ item.Major }}</td>
                    <td class="col-working-recent">{{ item.RecentCompany }}</td>
                    <td class="col-candidate-mining"></td>
                    <td class="col-unit-use">{{ item.Department }}</td>
                    <td class="col-fit">{{ item.FitStatus }}</td>
                    <td class="col-area">{{ item.Location }}</td>
                    <td class="col-introducer">{{ item.IntroducerName }}</td>
                    <td class="col-info-accept">{{ item.ReceiveInfo }}</td>
                    <td class="col-talent">{{ item.IsTalent }}</td>
                    <td class="col-label">{{ item.Tags }}</td>
                    <td class="col-status">{{ item.CandidateStatusName }}</td>
                    <td class="col-sex">{{ item.Gender }}</td>
                    <td class="col-dob">{{ formatDate(item.Birthday) }}</td>
                    <td class="col-address">{{ item.Address }}</td>
                    <td class="col-remove-reason">{{ item.RejectReason }}</td>
                    <td class="col-collaborator">{{ item.CollaboratorName }}</td>
                    <td class="coldate-accept">{{ formatDate(item.ReceiveDate) }}</td>
                    <td class="col-status-invite">{{ item.InviteStatus }}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- Table bottom -->
            <div class="table-bottom flex">
              <div class="table-bottom-left">
                <span class="text-total"
                  >Tổng: <b class="total-number">{{ totalRecords }}</b> bản ghi</span
                >
              </div>

              <div class="table-bottom-right display-flex justify-flex-end">
                <div class="per-page-label">Số bản ghi/trang</div>

                <div class="per-page-select" @click="isShowPageSize = !isShowPageSize">
                  <span class="per-page-text">{{ pageSize }}</span>
                  <div class="icon icon-sb-down"></div>

                  <div class="per-page-options" :class="{ show: isShowPageSize }">
                    <div
                      class="option-item"
                      :class="{ selected: pageSize === 15 }"
                      @click="changePageSize(15)"
                    >
                      15
                    </div>
                    <div
                      class="option-item"
                      :class="{ selected: pageSize === 25 }"
                      @click="changePageSize(25)"
                    >
                      25
                    </div>
                    <div
                      class="option-item"
                      :class="{ selected: pageSize === 50 }"
                      @click="changePageSize(50)"
                    >
                      50
                    </div>
                    <div
                      class="option-item"
                      :class="{ selected: pageSize === 100 }"
                      @click="changePageSize(100)"
                    >
                      100
                    </div>
                  </div>
                </div>

                <div class="page-range">
                  {{ (currentPage - 1) * pageSize + 1 }} -
                  {{ Math.min(currentPage * pageSize, totalRecords) }} bản ghi
                </div>

                <div class="pagination-controls">
                  <div
                    class="icon-btn"
                    :style="{ opacity: currentPage === 1 ? 0.5 : 1 }"
                    @click="prevPage"
                  >
                    <div class="icon icon-sb-left"></div>
                  </div>
                  <div
                    class="icon-btn"
                    :style="{ opacity: currentPage * pageSize >= totalRecords ? 0.5 : 1 }"
                    @click="nextPage"
                  >
                    <div class="icon icon-sb-right"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <CandidateDetail v-model="isShowForm" @save="handleSaveSuccess" />
</template>
<style scoped>
/*MAIN-CONTENT (CONTENT-RIGHT)*/
/* Page Content - DDT */
.page-content {
  height: 50px;
  display: flex;
  justify-content: space-between;
  padding: 16px 24px 0 24px;
  flex-shrink: 0; /* THÊM DÒNG NÀY */
}

.page-content-left {
  font-size: 20px !important;
  font-weight: 700;
  padding-top: 8px;
  padding-bottom: 4px;
  align-items: center;
}
.search-grid {
  margin-right: 16px;
  width: 300px;
  /* Căn chỉnh flex */
  display: flex;
  align-items: center; /* Căn giữa dọc */
  padding: 0 8px; /* Khoảng cách lề trong */
}
.dx-texteditor-buttons-container {
  display: flex;
  width: auto;
  flex-grow: 0;
  flex-basis: content;
  align-items: center;
}
.dx-texteditor-container {
  display: flex;
  position: relative;
  overflow: hidden;
  width: 100%;
  height: 100%;
}
.page-content-right {
  display: flex;
}

/* Nút Thêm Ứng Viên (Split Button) */
.btn-add {
  display: inline-flex;
  align-items: center;
  background-color: var(--primary-color);
  color: #fff;
  border-radius: 4px;
  height: 36px;
  cursor: pointer;
  overflow: hidden;
  transition: background-color 0.2s;
}

.btn-add:hover {
  background-color: var(--primary-hover);
}

.btn-add-main {
  display: flex;
  align-items: center;
  padding: 0 12px 0 16px;
  gap: 8px;
  height: 100%;
}

.title-add {
  font-weight: 500;
  white-space: nowrap;
}

.btn-add-arrow {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 100%;
  border-left: 1px solid rgba(255, 255, 255, 0.2);
}

.btn-add .icon {
  background-color: #fff !important;
}

/* =========================================
   6. TABLE AREA (KHUNG BẢNG DỮ LIỆU)
   ========================================= */
.center {
  height: 100%;
  border-radius: 3px;
}
.main-content-list {
  height: 100%;
  overflow: hidden;
  display: flex; /* THÊM */
  flex-direction: column; /* THÊM */
  flex: 1;
}
.table-content {
  width: 100%;
  flex: 1;
  padding: 24px;
  display: flex;
  flex-direction: column;
  overflow: hidden; /* Ngăn scroll thừa */
}
.table-content-wrapper {
  flex: 1; /* Quan trọng: Giãn ra để chứa bảng */
  display: flex;
  height: 100%;
  width: 100%;
  min-height: 0; /* Fix lỗi Firefox */
}
.candidate-wrapper-content {
  width: 100%;
  height: 100%;
  background-color: #fff;
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
/* Toolbar trên bảng (Search & Icons) */
.toolbar-grid {
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
}
.toolbar-grid-container {
  color: #212121;
  padding: 16px;
  min-height: 64px;
  white-space: nowrap;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
  flex-shrink: 0; /* Đảm bảo toolbar không bị co lại */
}
.toolbar-grid-default {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  gap: 10px;
}
/*search table */
.search-on-tab-can {
  height: 36px;
  width: 300px;
  border: 1px solid #e0e6ec;
  border-radius: 4px;
  display: flex;
  align-items: center;
  padding: 0 8px;
}
.table-top-left {
  width: 300px;
  border-radius: 4px;
}
.table-top {
  flex-shrink: 0 !important;
  background-color: #fff;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
}
.table-top-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  min-height: 64px;
}
.min-width-0 {
  min-width: 0 !important;
}
.bg-white {
  background-color: #fff;
}
.toolbar-grid-container {
  padding: 16px 16px;
}
.search {
  display: flex;
  position: relative;
  overflow: hidden;
  width: 100%;
  height: 100%;
}
.search-icon {
  display: flex;
  width: auto;
  flex-grow: 0;
  flex-basis: content;
  align-items: center;
}
.dx-texteditor-input-container {
  display: flex;
  flex-grow: 1;
  position: relative;
  align-items: baseline;
}
.search-icon .icon-sb-start {
  position: absolute;
  top: 0; /* Hoặc giá trị khác để canh chỉnh */
  left: 0;
  color: white; /* Màu icon đè */
  border-radius: 50%; /* Làm tròn nếu cần */
  padding: 2px;
}

.icons {
  display: inline-flex;
  border-radius: 4px;
  border: 4px;
}

.btn-square {
  width: 36px;
  height: 36px;
  border: 1px solid #e0e6ec;
  border-radius: 4px;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 8px;
  margin: 0px 8px 0px 0px;
}

.btn-square:hover {
  background-color: #9cc2f0;
  border-color: var(--primary-color);
}

/* Input Search trong bảng */
.search {
  height: 32px;
  width: 240px;
  background-color: #fff;
  display: flex;
  align-items: center;
  padding: 0 8px;
}

.search:hover {
  border-color: var(--primary-color);
}

/* TABLE - PHẦN QUAN TRỌNG NHẤT */
.table-wrapper {
  flex: 1 1 0 auto !important;
  overflow: auto !important;
  width: 100% !important;
  background-color: #fff;
  min-height: 0;
  position: relative;
}

/* CỐ ĐỊNH TIÊU ĐỀ BẢNG - QUAN TRỌNG */
table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
}

/* THÊM CSS CHO THEAD TH ĐỂ CỐ ĐỊNH */
thead th {
  position: sticky !important;
  top: 0 !important;
  z-index: 10 !important;
  height: 48px;
  padding: 0 16px;
  text-align: left;
  white-space: nowrap;
  border-bottom: 1px solid #c7c7c7;
  border-right: 1px solid #e0e0e0;
  box-shadow: 0 1px 0 #c7c7c7;
  font-weight: 600;
  background-color: #ddd;
}

tbody td {
  height: 48px;
  padding: 0 16px;
  white-space: nowrap;
  border-bottom: 1px solid #e0e0e0;
  border-right: 1px solid #f0f0f0;
}

tbody tr:hover td {
  background-color: #e5f3ff;
  cursor: pointer;
}

/* TABLE-FOOTER*/
.table-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background-color: #f5f5f5 !important;
  border-top: 1px solid #e0e0e0;
  border-bottom-left-radius: 4px;
  border-bottom-right-radius: 4px;
  height: 56px;
  box-sizing: border-box;
  flex-shrink: 0 !important;
  position: relative !important;
  z-index: 20;
}

/* Phần chữ bên trái: Tổng số bản ghi */
.table-bottom-left .text-total {
  font-size: 13px;
  color: #111;
}

.table-bottom-left .total-number {
  font-weight: 700;
}

/* Phần chức năng bên phải */
.table-bottom-right {
  display: flex;
  align-items: center;
  gap: 16px; /* Khoảng cách giữa các thành phần */
}

.per-page-label {
  color: #666; /* Màu chữ phụ */
}

/* Ô chọn số bản ghi (Dropdown) */
.per-page-select {
  position: relative;
  user-select: none; /* Không cho bôi đen chữ */
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  background-color: #fff;
}

.per-page-text {
  font-weight: 500;
}

/* Menu Dropdown (Ẩn mặc định) */
.per-page-options {
  display: none;
  position: absolute;
  bottom: 100%; /* Hiện lên trên */
  right: 0;

  min-width: 100px; /* Đảm bảo menu không bị bé quá */
  width: max-content; /* Tự động dãn theo nội dung số 100 */

  background-color: #fff;
  border: 1px solid #d0d0d0;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  border-radius: 4px;
  padding: 4px 0;
  margin-bottom: 4px;

  z-index: 9999; /* QUAN TRỌNG: Tăng lên thật cao để không bị bảng che mất */
}
/* Khi có class .show thì hiện lên */
.per-page-options.show {
  display: block;
}
/* Từng dòng tùy chọn */
.option-item {
  padding: 8px 16px;
  font-size: 13px;
  color: #111;
  cursor: pointer;
  text-align: left;
}

/* Hover vào dòng nào thì sáng dòng đó */
.option-item:hover {
  background-color: #e5f3ff; /* Màu xanh nhạt MISA */
  color: #2680eb;
}

/* Dòng đang được chọn */
.option-item.selected {
  background-color: #2680eb;
  color: #fff;
  pointer-events: none; /* Không cho click lại */
}
.page-range {
  font-weight: 700;
  color: #111;
}

/* Các nút điều hướng (< >) */
.pagination-controls {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-left: 8px;
}

.icon-btn {
  font-size: 18px;
  color: #666;
  cursor: pointer;
  user-select: none;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  height: 24px;
  border-radius: 4px;
}

.icon-btn:hover {
  color: #111;
  background-color: #e0e0e0;
}

/* Class cho icon mũi tên trong dropdown */
.icon-sb-down {
  background-position: center;
  background-repeat: no-repeat;
  width: 16px;
  height: 16px;
  /* Nếu bạn dùng font icon hoặc background image thì giữ nguyên class cũ của bạn */
}
/* ... CSS cũ của bạn ... */

/* Thêm đoạn này xuống cuối */
.per-page-options {
  display: none;
}
.per-page-options.show {
  display: block;
}
</style>
