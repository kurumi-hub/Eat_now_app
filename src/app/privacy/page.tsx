import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Chính sách Bảo mật | EatNow",
  description: "Cách EatNow thu thập, sử dụng và bảo vệ thông tin cá nhân của người dùng.",
};

export default function PrivacyPage() {
  return (
    <main className="info-doc-page">
      <div className="info-doc-container">
        <header className="info-doc-hero">
          <p className="info-doc-hero__eyebrow">Quyền riêng tư</p>
          <h1>Chính sách Bảo mật EatNow</h1>
          <p>
            EatNow cam kết bảo vệ dữ liệu cá nhân của bạn và chỉ sử dụng thông tin phục vụ trực tiếp cho trải nghiệm đặt món, giao hàng và hỗ trợ đơn hàng.
          </p>
        </header>

        <section className="info-doc-card">
          <h2>1. Thông tin chúng tôi thu thập</h2>
          <ul>
            <li>Thông tin tài khoản: họ tên, email, số điện thoại liên hệ.</li>
            <li>Địa chỉ giao hàng và vị trí tọa độ bạn chủ động chọn để tính phí giao hàng và gợi ý quán gần bạn.</li>
            <li>Lịch sử đơn hàng, voucher đã nhận và tùy chọn khẩu vị/dị ứng bạn lưu trong cài đặt.</li>
          </ul>
        </section>

        <section className="info-doc-card">
          <h2>2. Mục đích sử dụng và chia sẻ</h2>
          <ul>
            <li>Truyền thông tin đơn hàng cần thiết tới nhà hàng và tài xế để thực hiện giao nhận.</li>
            <li>Gửi thông báo trạng thái đơn hàng và xử lý hỗ trợ khi có yêu cầu.</li>
            <li>Không bán hoặc chia sẻ dữ liệu cá nhân của bạn cho bên thứ ba ngoài phạm vi vận hành đơn hàng và thanh toán.</li>
          </ul>
        </section>

        <section className="info-doc-card">
          <h2>3. Quyền kiểm soát của bạn</h2>
          <p>
            Bạn có thể chỉnh sửa hồ sơ, quản lý địa chỉ, thay đổi cài đặt thông báo hoặc yêu cầu hỗ trợ về dữ liệu cá nhân qua <strong>support@eatnow.vn</strong>.
          </p>
          <div className="info-doc-actions">
            <Link href="/terms" className="route-button">
              Xem Điều khoản Dịch vụ
            </Link>
            <Link href="/?home=1" className="route-button route-button--primary">
              Về trang chủ
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
