<template>
    <div class="sidebar">
          <div class="sidebar-list">
            <div
              class="sidebar-item item-content display-flex align-items-center"
            >
              <div class="icon sidebar-icon icon-sb-recruiment"></div>
              <div class="sidebar-content icon-text">Tin tuyển dụng</div>
            </div>
            <div
              class="sidebar-item item-content display-flex align-items-center"
            >
              <div class="icon sidebar-icon icon-sb-candidate"></div>
              <div class="sidebar-content icon-text">Ứng viên</div>
            </div>
            <div
              class="sidebar-item item-content display-flex align-items-center"
            >
              <div class="icon sidebar-icon icon-sb-calendar"></div>
              <div class="sidebar-content icon-text">Lịch</div>
            </div>
            <div
              class="sidebar-item item-content display-flex align-items-center"
            >
              <div class="icon sidebar-icon icon-sb-cadidate-talen"></div>
              <div class="sidebar-content icon-text">Kho tiềm năng</div>
            </div>
            <div
              class="sidebar-item item-content display-flex align-items-center"
            >
              <div class="icon sidebar-icon icon-sb-recruiment-campaign"></div>
              <div class="sidebar-content icon-text">Chiến dịch tuyển dụng</div>
            </div>
            <div
              class="sidebar-item item-content display-flex align-items-center"
            >
              <div class="icon sidebar-icon icon-sb-task-active"></div>
              <div class="sidebar-content icon-text">Công việc</div>
            </div>
            <div
              class="sidebar-item item-content display-flex align-items-center"
            >
              <div class="icon sidebar-icon icon-sb-email-ai-marketing"></div>
              <div class="sidebar-content icon-text">aiMarketing</div>
            </div>
            <div
              class="sidebar-item item-content display-flex align-items-center"
            >
              <div class="icon sidebar-icon icon-sb-chatbox-active"></div>
              <div class="sidebar-content icon-text">Trao đổi với ứng viên</div>
            </div>
            <div
              class="sidebar-item item-content display-flex align-items-center"
            >
              <div class="icon sidebar-icon icon-sb-report"></div>
              <div class="sidebar-content icon-text">Báo cáo</div>
            </div>
            <div
              class="sidebar-item item-content display-flex align-items-center"
            >
              <div class="icon sidebar-icon icon-sb-setting"></div>
              <div class="sidebar-content icon-text">Thiết lập</div>
            </div>
            <div
              class="sidebar-item item-content display-flex align-items-center"
            >
              <div class="icon sidebar-icon icon-sb-other"></div>
              <div class="sidebar-content icon-text">Khác</div>
            </div>
          </div>
        </div>
</template>
<style scoped>
.sidebar {
  width: var(--sidebar-width);
  background-image: url("@/assets/images/event-sidebar.86fc6daf7938e471.svg");
  border-right: none;
  background-repeat: no-repeat;
  background-position: bottom center;
  background-size: 100% auto;
  background-color: #051529;
  padding-top: 32px;
  padding-bottom: 16px;
}
.sidebar-content {
  font-family: Inter;
}
.sidebar-item {
  display: flex;
  align-items: center;
  gap: 12px;
  font: Inter;
  padding: 10px 16px;
  color: var(--bg-white);
  cursor: pointer;
  color: #c5ccd5;
  border-radius: 4px;
  padding: 8px 12px;
  margin: 12px;
  margin-top: unset;
  font-weight: 500;
  position: relative;
  font-size: 14px;
}
.item-content {
  color: #c5ccd5;
  border-radius: 4px;
  padding: 8px 12px;
  margin: 12px;
  margin-top: unset;
}
.sidebar-item:hover {
  background-color: var(--sidebar-item-active); /* Gom css hover trùng lặp */
  padding: 8px 12px;
  margin: 0px 12px 12px;
  border-radius: 4px;
  transition: background-color 0.2s ease, transform 0.2s ease; /* Mượt mà trong 0.3s */
}
.sidebar-item.active {
  background-color: var(--sidebar-item-active);
  color: #fff;
}

.sidebar-item .icon {
  background-color: var(--bg-white);
}

</style>