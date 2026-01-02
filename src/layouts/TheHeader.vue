<template>
<div class="header">
        <div class="header-content">
          <div class="header-wrap display-flex">
            <div class="header-left display-flex">
              <div
                class="header-title display-flex align-items-center p-l-16 event-noel"
              >
                <div class="switch-app display-flex pointer">
                  <div class="icon-switch-app display-flex pointer"></div>
                </div>
                <div class="pos-relative mx-3 display-flex align-items-center">
                  <div
                    class="pos-relative pointer header-logo-container header-style"
                  >
                    <div class="icon-recuiment"></div>
                  </div>
                  <div class="icon-logo-bg icon-noel pointer"></div>
                </div>
                <div class="title-name m-r-24 pointer">Tuyển dụng</div>
              </div>
              <div class="header-center flex display-flex align-items-center">
                <div
                  class="header-search-container display-flex align-items-center dx-editor-outlined"
                >
                  <div class="dx-texteditor-container display-flex">
                    <div
                      class="dx-texteditor-input-container display-flex align-items-center"
                    >
                      <div
                        class="display-flex icon icon-search-basic"
                      ></div>

                      <input
                        class="header-search-input flex dx-placeholder"
                        type="text"
                        placeholder="Tìm kiếm tin tuyển dụng, ứng viên, nhân tài..."
                      />
                    </div>
                    <div
                      class="dx-texteditor-buttons-container display-flex justify-space-center"
                    >
                      <span class="dx-clear-button-area">
                        <span class="dx-icon dx-icon-clear"></span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              class="header-right display-flex align-items-center justify-flex-between"
            >
              <div
                class="header-recruit-site display-flex align-items-center m-r-20"
              >
                <div class="icon icon-nav-globe m-r-10"></div>
                <div class="site-text icon-text">Website tuyển dụng</div>
              </div>
              <div class="notification-new">
                <div class="icon-nav-megaphone"></div>
              </div>
              <div class="header-cart mr-3">
                <div class="header-cart">
                  <div class="icon-nav-cart"></div>
                </div>
              </div>
              <div
                class="header-actions display-flex align-items-center pointer"
              >
                <div class="apui-user-controlpanel-item m-r-12">
                  <div
                    class="apui-user-controlpanel-item icon-nav-user-add"
                  ></div>
                </div>

                <div
                  class="header-icon-controlpanel misa-messbox-message-trigger m-r-12"
                >
                  <div
                    class="apui-user-controlpanel-item apui-tooltip-trigger icon-nav-chat"
                  ></div>
                </div>

                <div class="nav-item m-r-12">
                  <div
                    class="apui-user-controlpanel-item apui-tooltip-trigger icon-nav-bell"
                  ></div>
                  <div class="icon-nav-bell-notice"></div>
                </div>

                <div class="nav-item m-r-12">
                  <div
                    class="apui-user-controlpanel-item apui-tooltip-trigger icon icon-nav-help"
                  ></div>
                </div>

                <div class="nav-item m-r-12">
                  <div
                    class="apui-user-controlpanel-item apui-tooltip-trigger icon icon-nav-more"
                  ></div>
                </div>

                <div class="nav-item m-r-12">
                  <div
                    class="apui-user-controlpanel-item apui-tooltip-trigger icon-nav-idea"
                  ></div>
                </div>
                <div
                  class="header-user-profile apui-user-controlpanel-item apui-tooltip-trigger"
                >
                  <img
                    alt="User"
                    class="user-avatar"
                    src="https://amisplatform.misacdn.net/APIS/PlatformAPI/api/Avatar/77b8feac-dfe5-4b47-b1ff-ac9a2eaced5a/LT0YJBOP.jpg?avatarID=03762a31-c8c5-45ae-887b-17bcdc47043b&width=64&height=64"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
</template>
<style scoped>
.container .header {
  height: var(--header-height);
  background-color: var(--bg-white);
  border-bottom: 1px solid var(--border-color);
}
.header-wrap {
  display: flex;
  height: 48px;
  width: 100%; /* Bắt buộc thêm dòng này để khung dãn hết màn hình */
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  color: #1e2633;
  background: #ffffff;
  padding-right: 14px;
}
.header-style {
  width: 40px;
  height: 48px;
}
.header-left {
  display: flex;
  align-items: center; /* Căn giữa dọc logo và ô tìm kiếm */
  max-width: 650px; /* Chuẩn mẫu */
  width: auto;
  height: 100%;
}
.header-right {
  display: flex;
  align-items: center;
  justify-content: flex-end; /* Đảm bảo nội dung dồn về đuôi */
  height: 100%;
}
.event-noel {
  display: flex;
  align-items: center;
  height: 100%;
  background-image: url("@/assets/images/navbar-bg-noel.ff04816e6511986f.svg");
  background-position: left center;
  background-repeat: no-repeat;
  background-size: cover;
  padding-left: 16px;
}
.switch-app {
  z-index: 3;
}

.header-title {
  background-position: left;
  background-repeat: no-repeat;
  background-size: cover;
  padding-left: 16px;
}
.title-name {
  color: #1f1f1f;
  font-size: 18px !important;
  font-family: Inter;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  -webkit-user-select: none;
  user-select: none;
  margin-left: -12px;
  margin-right: 24px; /* Khoảng cách với ô tìm kiếm */
}
.header-logo-container {
  height: 48px;
  max-height: 48px;
  overflow: hidden;
  margin-left: 24px;
  margin-right: 10px;
}
.icon-recuiment {
  background-position: center;
  background-repeat: no-repeat;
  background-size: contain;
}
.icon-logo-bg {
  background-image: url("@/assets/images/event-header.8a0adb3bd0c107ff.svg");
  background-position: bottom;
  background-repeat: no-repeat;
  background-size: contain;
  height: 48px;
  width: 103px;
  position: absolute;
  bottom: 0px;
  z-index: 2;
  margin-left: -9px;
}
.dx-texteditor-container {
  display: flex;
  position: relative;
  overflow: hidden;
  width: 100%;
  height: 100%;
}
/*Layout border*/
.header-search-container {
  width: 365px; /* Theo element.style */
  height: 32px; /* Theo element.style */
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 4px; /* Bo góc nhẹ */
  box-sizing: border-box;
  overflow: hidden; /* Ẩn phần thừa */
}

/* INPUT */
.header-search-input {
  width: 100%;
  height: 100%;
  border: none !important;
  outline: none !important;
  background: transparent;

  font-family: Inter, Helvetica, Arial, sans-serif;
  font-weight: 400;
  font-size: 14px !important;

  /* Padding chuẩn để không đè icon */
  padding-left: 32px !important; /* Chừa chỗ cho icon */
  padding-right: 16px !important;
  padding-top: 1px !important;
  padding-bottom: 1px !important;

  min-height: 32px; /* Theo min-height: 32px */
  box-sizing: border-box;
}

/* Placeholder */
.header-search-input::placeholder {
  color: #999 !important;
  opacity: 1;
}

/*Edit container*/
.dx-texteditor-container {
  display: flex;
  position: relative;
  overflow: hidden;
  width: 100%;
  height: 100%;
}

.dx-texteditor-input-container {
  display: flex;
  flex-grow: 1;
  position: relative;
  align-items: center; /* Đổi baseline thành center cho dễ căn giữa dọc */
  width: 100%;
}

/* Icon Search for Input Search */
.dx-icon-search {
  /* Vị trí tuyệt đối */
  position: absolute;
  top: 50%;
  transform: translateY(
    -50%
  ); /* Kỹ thuật căn giữa: 1/2 chiều cao icon (34/2) */
  left: 0;

  /* Kích thước */
  width: 34px;
  height: 34px;
  padding: 8px;
  margin-top: 0 !important; /* Xóa margin cũ gây lệch */

  /* Style */
  color: #999;
  text-align: center;
  pointer-events: none; /* Để click xuyên qua icon vào input */
  z-index: 10;

  /* Vì bạn không có font DXIcons, ta dùng ảnh SVG nền thay thế */
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23999'%3E%3Cpath d='M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: center;
  background-size: 18px 18px; /* Theo thông số background-size: 18px 18px */
}
/*END INPUT*/
/*HEADER RIGHT*/
.header-recruit-site {
  min-width: 153px;
}
.notification-new {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  transition: all 0.3s ease;
  cursor: pointer;
  background: transparent;
  margin-right: 12px;
}
.header-cart {
  position: relative;
  height: 20px;
  aspect-ratio: 1 / 1;
  background: #fff;
}
.icon-nav-cart-notice {
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  position: absolute;
  top: 0;
  right: 0;
  transform: translate(50%, -50%);
  height: 16px;
  aspect-ratio: 1 / 1;
  background-color: red;
  font-size: 10px;
  font-weight: 700;
  color: #fff;
}
.apui-user-controlpanel-item {
  width: 32px;
  height: 32px;
  margin-right: 12px !important;
  margin-top: 0 !important;
  border-radius: 16px;
  background-position: center;
  background-size: 24px;
  background-repeat: no-repeat;
  overflow: unset;
  cursor: pointer;
}
.apui-tooltip-trigger {
  position: relative;
  overflow: unset;
}
.misa-messbox-message-trigger {
  position: relative;
  cursor: pointer;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
}
.icon-nav-bell-notive {
  background-color: #ff2929;
  color: #fff;
  position: absolute;
  top: -4px;
  right: -6px;
  padding: 0 7px;
  border-radius: 24px;
  height: 16px;
  line-height: 16px;
  font-size: 10px;
  -webkit-user-select: none;
  user-select: none;
  font-weight: 700;
  display: block;
}
.header-user-profile {
  border-radius: 50%;
  cursor: pointer;
  width: 32px;
  height: 32px;
  overflow: hidden;
  border: none;
}
.user-avatar {
  width: 100%;
  height: 100%;
  max-width: 32px;
  max-height: 32px;
}

/*Image-avatar*/
img {
  vertical-align: middle;
  border-style: none;
}
</style>