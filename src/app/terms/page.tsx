import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Điều khoản Dịch vụ | EatNow",
  description: "Các điều khoản và quy định sử dụng dịch vụ đặt đồ ăn trực tuyến EatNow.",
};

export default function TermsPage() {
  return (
    <main className="info-doc-page">
      <div className="info-doc-container">
        <header className="info-doc-hero">
          <p className="info-doc-hero__eyebrow">Pháp lý</p>
          <h1>Điều khoản Dịch vụ EatNow</h1>
          <p>
            Khi tạo tài khoản và đặt hàng trên EatNow, bạn đồng ý tuân thủ các điều khoản sử dụng dưới đây nhằm đảm bảo quyền lợi cho khách hàng, nhà hàng và đối tác tài xế.
          </p>
        </header>

        <section className="info-doc-card">
          <h2>1. Tài khoản người dùng</h2>
          <ul>
            <li>Người dùng chịu trách nhiệm cung cấp chính xác thông tin liên hệ và địa chỉ giao hàng.</li>
            <li>Không chia sẻ mật khẩu hoặc mã xác thực OTP cho bất kỳ bên thứ ba nào.</li>
          </ul>
        </section>

        <section className="info-doc-card">
          <h2>2. Đặt đơn, giá bán và thanh toán</h2>
          <ul>
            <li>Giá món, phí giao hàng và ưu đãi được tính toán minh bạch trước khi bạn xác nhận đặt đơn.</li>
            <li>Đơn hàng có thể được hủy trước khi nhà hàng bắt đầu chế biến; các giao dịch VNPay bị hủy hợp lệ sẽ được hoàn tiền theo quy trình cổng thanh toán.</li>
          </ul>
        </section>

        <section className="info-doc-card">
          <h2>3. Hỗ trợ và giải quyết khiếu nại</h2>
          <p>
            Mọi phản ánh về chất lượng món ăn hoặc giao nhận vui lòng gửi về <strong>support@eatnow.vn</strong> hoặc gọi <strong>1900 1234</strong> trong vòng 24 giờ kể từ thời điểm nhận đơn.
          </p>
          <div className="info-doc-actions">
            <Link href="/privacy" className="route-button">
              Xem Chính sách Bảo mật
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
