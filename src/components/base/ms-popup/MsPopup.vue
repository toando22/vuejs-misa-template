<template>
  <Teleport to="body">
    <div class="modal" :class="{ open: modelValue }" id="modal-add-candidate">
      <div class="modal-overlay" @click="close"></div>
      <div class="modal-box" :style="{ width: width }">
        <div class="modal-header">
          <h2 class="modal-title fs-24">{{ title }}</h2>
          <div
            class="icon icon-sb-close js-close-modal"
            style="cursor: pointer"
            @click="close"
          ></div>
        </div>

        <div class="modal-body">
          <slot name="body"></slot>
        </div>

        <div class="modal-footer">
          <slot name="footer"></slot>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
const props = defineProps({
  modelValue: { type: Boolean, default: false },
  title: { type: String, default: 'Tiêu đề' },
  width: { type: String, default: '900px' }, // Mặc định độ rộng 900px cho đẹp
})

const emit = defineEmits(['update:modelValue'])

const close = () => {
  emit('update:modelValue', false)
}
</script>

<style scoped>
/* --- CSS KHUNG MODAL (Cắt từ code cũ của bạn sang) --- */
.modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: none;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal.open {
  display: flex;
}

.modal-overlay {
  position: absolute;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.4);
}

.modal-box {
  background-color: #fff;
  height: auto;
  max-height: 695.4px;
  min-height: 0px;
  border-radius: 4px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  position: relative;
  z-index: 1001;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  margin: 24px 16px 0 24px;
}

.modal-title {
  font-size: 24px;
  font-weight: 700;
  margin: 0;
}

.modal-body {
  padding: 24px;
  overflow-y: auto;
  overflow-x: hidden;
  flex: 1;
}

.modal-footer {
  width: 100% !important;
  height: 56px !important;
  padding: 9px 24px !important;
  border-top: 1px solid #dddde4;
  background-color: #f1f2f5 !important;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: flex-end;
}
</style>
