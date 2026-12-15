import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Trung tâm trợ giúp | EatNow",
  description: "Hướng dẫn đặt món, sử dụng voucher, thanh toán và liên hệ hỗ trợ EatNow.",
};

export default function HelpPage() {
  return (
    <main className="info-doc-page">
      <div className="info-doc-container">
        <header className="info-doc-hero">
          <p className="info-doc-hero__eyebrow">Trung tâm trợ giúp</p>
          <h1>EatNow có thể hỗ trợ gì cho bạn?</h1>
          <p>
            Tổng hợp các hướng dẫn nhanh về đặt món, áp dụng mã ưu đãi, thanh toán và xử lý sự cố giao hàng.
          </p>
        </header>

        <section className="info-doc-card">
          <h2>1. Đặt món và quản lý giỏ hàng</h2>
          <ul>
            <li>Mỗi đơn hàng được đặt từ một nhà hàng để đảm bảo thời gian chuẩn bị và giao hàng nhanh nhất.</li>
            <li>Bạn có thể tùy chọn kích cỡ, topping và ghi chú cho bếp trước khi thêm vào giỏ.</li>
            <li>Khi đổi sang món của nhà hàng khác, hệ thống sẽ hỏi xác nhận trước khi thay thế giỏ hiện tại.</li>
          </ul>
        </section>

        <section className="info-doc-card">
          <h2>2. Cách áp dụng Voucher và Flash Sale</h2>
          <ul>
            <li>Bạn có thể kết hợp tối đa 3 nhóm ưu đãi trên cùng một đơn: ưu đãi nhà hàng, ưu đãi EatNow và ưu đãi vận chuyển.</li>
            <li>Voucher giới hạn cần được nhận vào <strong>Kho của tôi</strong> tại trang Ưu đãi trước khi thanh toán.</li>
            <li>Các món Flash Sale tự động áp dụng mức giá ưu đãi trong khung giờ còn suất.</li>
          </ul>
        </section>

        <section className="info-doc-card">
          <h2>3. Thanh toán và hỗ trợ đơn hàng</h2>
          <ul>
            <li>EatNow hỗ trợ thanh toán tiền mặt khi nhận hàng (COD) và thanh toán trực tuyến qua VNPay.</li>
            <li>Bạn có thể theo dõi trạng thái bếp, vị trí tài xế và ảnh xác nhận giao hàng tại mục <strong>Đơn hàng</strong>.</li>
            <li>Nếu gặp lỗi thanh toán hoặc thiếu món, liên hệ hotline <strong>1900 1234</strong> (07:00 – 22:00) hoặc email <strong>support@eatnow.vn</strong> kèm mã đơn hàng.</li>
          </ul>
          <div className="info-doc-actions">
            <Link href="/restaurants" className="route-button route-button--primary">
              Khám phá nhà hàng
            </Link>
            <Link href="/orders" className="route-button">
              Xem đơn hàng của tôi
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
