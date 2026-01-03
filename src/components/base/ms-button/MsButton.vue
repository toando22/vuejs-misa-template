<template>
  <button :class="['ms-button', `ms-button--${type}`]">
    <div
      v-if="icon && positionIcon === 'left'"
      class="ms-button__icon ms-button__icon--left icon"
      :class="icon"
    ></div>

    <span class="ms-button__content">
      <slot></slot>
    </span>

    <div
      v-if="icon && positionIcon === 'right'"
      class="ms-button__icon ms-button__icon--right icon"
      :class="icon"
    ></div>
  </button>
</template>

<script setup>
const props = defineProps({
  icon: {
    type: String, // Sửa thành String để truyền tên class (vd: 'icon-sb-add')
    default: null,
  },
  positionIcon: {
    type: String,
    default: 'left',
    validator: (value) => ['left', 'right'].includes(value),
  },
  type: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'secondary', 'link', 'danger'].includes(value),
  },
})
</script>

<style scoped>
.ms-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 16px; /* Padding ngang chuẩn */
  height: 36px; /* Chiều cao chuẩn MISA */
  border: 1px solid transparent;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s ease;
  white-space: nowrap;
}

/* --- PRIMARY (Nút chính - Xanh) --- */
.ms-button--primary {
  background-color: var(--primary-color, #2680eb);
  color: #fff;
  border-color: var(--primary-color, #2680eb);
}
.ms-button--primary:hover {
  background-color: var(--primary-hover, #1a73e8);
  border-color: var(--primary-hover, #1a73e8);
}

/* --- SECONDARY (Nút phụ - Trắng, viền xám - Dùng cho nút Hủy) --- */
.ms-button--secondary {
  background-color: #fff;
  color: #111;
  border-color: #e0e0e0;
}
.ms-button--secondary:hover {
  background-color: #f2f2f2;
}

/* --- LINK (Nút dạng liên kết) --- */
.ms-button--link {
  background: none;
  color: var(--primary-color, #2680eb);
  padding: 0;
  height: auto;
}

/* --- DANGER (Nút xóa - Đỏ) --- */
.ms-button--danger {
  background-color: #dc3545;
  color: white;
  border-color: #dc3545;
}

/* --- CSS cho Icon bên trong --- */
.ms-button__icon {
  width: 20px; /* Kích thước icon chuẩn */
  height: 20px;
  background-repeat: no-repeat;
  background-position: center;
}

.ms-button__icon--left {
  margin-right: 8px;
}

.ms-button__icon--right {
  margin-left: 8px;
}
</style>
