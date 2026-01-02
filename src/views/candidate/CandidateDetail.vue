<template>
  <MsPopup
    :modelValue="modelValue"
    @update:modelValue="$emit('update:modelValue', $event)"
    title="Thêm ứng viên"
  >
    <template #body>
      <div class="upload-section">
        <div class="upload-text">Kéo thả hoặc bấm vào đây để tải CV lên</div>
        <div class="upload-note">
          Chấp nhận file .doc, .docx, .pdf, .jpg, .jpeg, .png (Dung lượng &lt; 15 Mb)
        </div>
      </div>

      <div class="form flex display-flex">
        <div class="form-rigth">
          <div class="avatar">
            <div class="upload-section-image show-image custom-center display-flex">
              <div class="upload-image">
                <span>Ảnh</span>
              </div>
            </div>
          </div>
        </div>

        <div class="form-grid mr-2">
          <div class="form-group full-width m-row">
            <label>Họ và tên <span class="required">*</span></label>
            <input
              type="text"
              class="form-control"
              placeholder="Nhập họ và tên"
              id="inpName"
              v-model="candidate.CandidateName"
            />
          </div>

          <div class="form-group m-row">
            <label>Ngày sinh</label>
            <input type="date" class="form-control dup-row" v-model="candidate.Birthday" />
          </div>
          <div class="form-group m-row">
            <label>Giới tính</label>
            <select class="form-control" v-model="candidate.Gender">
              <option value="Nam">Nam</option>
              <option value="Nữ">Nữ</option>
              <option value="Khác">Khác</option>
            </select>
          </div>
          <div class="form-group full-width m-row">
            <label>Khu vực</label>
            <div class="input-group-row">
              <select class="form-control" v-model="candidate.Location">
                <option value="">Chọn giá trị</option>
                <option value="Hà Nội">Hà Nội</option>
                <option value="HCM">Hồ Chí Minh</option>
              </select>
              <div class="btn-square-icon">
                <div class="icon icon-sb-threepoint"></div>
              </div>
            </div>
          </div>

          <div class="form-group m-row">
            <label>Số điện thoại</label>
            <input
              type="text"
              class="form-control dup-row"
              placeholder="Nhập số điện thoại"
              id="inpPhone"
              v-model="candidate.Mobile"
            />
          </div>
          <div class="form-group m-row">
            <label>Email</label>
            <input
              type="email"
              class="form-control"
              placeholder="Nhập Email"
              id="inpEmail"
              v-model="candidate.Email"
            />
          </div>

          <div class="form-group full-width m-row">
            <label>Địa chỉ</label>
            <input
              type="text"
              class="form-control"
              placeholder="Nhập địa chỉ"
              v-model="candidate.Address"
            />
          </div>

          <div class="add-education flex display-flex full-width m-row">
            <div class="icon icon-sb-add"></div>
            <span>Thêm học vấn</span>
          </div>
          <div class="form-group m-row">
            <label>Ngày ứng tuyển</label>
            <input type="date" class="form-control dup-row" v-model="candidate.ApplyDate" />
          </div>
          <div class="form-group m-row">
            <label>Nhân sự khai thác</label>
            <select class="form-control"></select>
          </div>
          <div class="form-group m-row">
            <label>Cộng tác viên</label>
            <select class="form-control dup-row"></select>
          </div>
          <div class="form-group m-row">
            <label>Nguồn ứng tuyển</label>
            <select class="form-control"></select>
          </div>
          <div class="full-width m-row">
            <input type="checkbox" />
            <span>Thêm nhanh người tham chiếu vào kho ứng viên</span>
          </div>
          <div class="add-education flex display-flex full-width m-row">
            <div class="icon icon-sb-add"></div>
            <span>Thêm người giới thiệu</span>
          </div>
          <div class="form-group full-width m-row">
            <label>Nơi làm việc gần đây</label>
            <input
              type="text"
              class="form-control"
              placeholder="Nhập nơi làm việc gần đây"
              v-model="candidate.RecentCompany"
            />
          </div>
          <div class="add-education flex display-flex full-width m-row">
            <div class="icon icon-sb-add"></div>
            <span>Thêm kinh nghiệm làm việc</span>
          </div>
          <div class="form-group full-width m-row">
            <label>Nơi làm việc gần đây</label>
            <input type="text" class="form-control" placeholder="Nhập nơi làm việc" />
          </div>
          <div class="form-group full-width m-row">
            <label>Thời gian</label>
            <div class="full-width form-grid">
              <input type="date" class="form-control dup-row" />
              <input type="date" class="form-control" />
            </div>
          </div>
          <div class="form-group full-width m-row">
            <label>Vị trí công việc </label>
            <input
              type="text"
              class="form-control"
              placeholder="Nhập vị trí công việc"
              v-model="candidate.JobPositionName"
            />
          </div>
          <div class="form-group full-width m-row">
            <label>Mô tả công việc</label>
            <textarea
              class="form-area form-control"
              rows="4"
              cols="50"
              placeholder="Nhập mô tả công việc"
              style="height: 98.4px"
            ></textarea>
          </div>
        </div>
      </div>
    </template>

    <template #footer>
      <div class="float-right gap-8">
        <button class="btn btn-close js-close-modal" @click="$emit('update:modelValue', false)">
          Hủy
        </button>
        <button class="btn btn-primary" id="btnSave" @click="handleSave">Lưu</button>
      </div>
    </template>
  </MsPopup>
</template>

<script setup>
import { reactive } from 'vue'
import MsPopup from '@/components/base/ms-popup/MsPopup.vue'
import candidateApi from '@/api/candidateApi'

const props = defineProps({
  modelValue: Boolean,
})

const emit = defineEmits(['update:modelValue', 'save'])

// Dữ liệu Form (Reactive)
const candidate = reactive({
  CandidateName: '',
  Mobile: '',
  Email: '',
  Gender: 'Nam',
  Birthday: '',
  Location: '',
  Address: '',
  RecentCompany: '',
  JobPositionName: '',
  ApplyDate: new Date().toISOString().split('T')[0],
})

// Hàm Lưu
const handleSave = async () => {
  try {
    // Validate
    if (!candidate.CandidateName) {
      alert('Vui lòng nhập tên!')
      return
    }
    if (!candidate.Mobile) {
      alert('Vui lòng nhập SĐT!')
      return
    }

    // Gọi API
    await candidateApi.createCandidate(candidate)

    alert('Thêm mới thành công!')
    emit('save') // Load lại bảng
    emit('update:modelValue', false) // Đóng form

    // Reset form
    candidate.CandidateName = ''
    candidate.Mobile = ''
    candidate.Email = ''
  } catch (e) {
    console.error(e)
    alert('Có lỗi xảy ra!')
  }
}
</script>

<style scoped>
/* --- CSS NỘI DUNG FORM (Giữ nguyên từ code cũ) --- */

.float-right {
  display: flex;
  gap: 8px;
}
.btn {
  height: 36px !important;
  font-size: 14px !important;
  padding: 0px 16px;
  border-radius: 5px;
  min-width: 72px;
  border: 1px solid;
  display: inline-block;
  font-weight: 400;
  text-align: center;
  white-space: nowrap;
  vertical-align: middle;
  cursor: pointer;
}
.btn-close {
  color: #1e2633;
  border: none;
  background-color: unset;
  padding: 0px;
}
.btn-primary {
  color: #fff;
  background-color: #2680eb !important;
  border-color: #2680eb !important;
}

/* Upload Section */
.upload-section {
  border: 1px dashed #e0e0e0;
  background-color: #f9f9f9;
  padding: 32px;
  text-align: center;
  border-radius: 4px;
  margin-bottom: 24px;
}
.upload-section-image {
  width: 100%;
  height: 100%;
  border-radius: 50% !important;
  object-fit: cover;
  border: 1px dashed #e0e0e0;
}
.custom-center {
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.upload-image span {
  z-index: 1000000;
  color: #b2b2b2;
  font-size: 13px;
}
.avatar {
  width: 63px;
  height: 63px;
  border-radius: 50%;
  margin-right: 16px;
  margin-top: 3px;
  position: relative;
}
.upload-note {
  font-size: 12px;
  color: #666;
}
.upload-text {
  color: #2970f6;
}
.form-right .upload-image {
  padding: 15px 0px 0px;
}

/* Form Layout */
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  flex: 1;
  gap: 0 12px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.full-width {
  grid-column: span 2;
}

.form-area {
  height: 98.4px;
}

/* Form Controls */
label {
  font-weight: 500;
  font-size: 14px;
  margin-bottom: 4px;
}
.required {
  color: red;
}

.form-control {
  height: 36px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  padding: 0 12px;
  outline: none;
  width: 100%;
  box-sizing: border-box;
  margin-bottom: 12px;
}
.form-control:focus {
  border-color: var(--primary-color);
}

.input-group-row {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
}

.input-group-row .form-control {
  flex: 1;
  margin-bottom: 12px;
}

.btn-square-icon {
  width: 36px;
  height: 36px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  background-color: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  margin-bottom: 12px;
}

.btn-square-icon:hover {
  background-color: #f5f5f5;
  border-color: var(--primary-color);
}
.btn-secondary:hover {
  background-color: #d0d0d0;
}

.add-education {
  color: #2680eb;
  margin-bottom: 12px;
  cursor: pointer;
  align-items: center;
  gap: 4px;
}
.add-education .icon {
  background-color: #2680eb;
}
</style>
