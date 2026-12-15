"use client";

import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PhoneInTalkOutlinedIcon from "@mui/icons-material/PhoneInTalkOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import Link from "next/link";

import BrandLogo from "@/components/common/BrandLogo";

type SiteFooterProps = {
  onPlaceholder?: (message: string) => void;
};

const currentYear = new Date().getFullYear();

export default function SiteFooter(props: SiteFooterProps) {
  void props.onPlaceholder;
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__grid">
          <section className="site-footer__brand-column">
            <Link
              className="site-footer__brand"
              href="/?home=1"
              aria-label="EatNow trang chủ"
            >
              <BrandLogo alt="" className="site-footer__brand-image" sizes="160px" variant="horizontal" />
            </Link>
            <p className="site-footer__description">
              Món ngon quanh bạn, giao tận cửa nhanh chóng và an tâm trong từng
              đơn hàng.
            </p>
            <div className="site-footer__trust-note">
              <VerifiedOutlinedIcon fontSize="small" />
              <span>Đối tác được xác minh · Thanh toán an toàn</span>
            </div>
          </section>

          <nav className="site-footer__column" aria-label="Khám phá EatNow">
            <h2>Khám phá</h2>
            <Link href="/?home=1">Trang chủ</Link>
            <Link href="/restaurants">Danh sách nhà hàng</Link>
            <Link href="/vouchers">Ưu đãi và voucher</Link>
            <Link href="/account/seller">Trở thành đối tác</Link>
          </nav>

          <nav className="site-footer__column" aria-label="Thông tin hỗ trợ">
            <h2>Hỗ trợ</h2>
            <Link href="/help">Trung tâm trợ giúp</Link>
            <Link href="/terms">Điều khoản sử dụng</Link>
            <Link href="/privacy">Chính sách bảo mật</Link>
          </nav>

          <section className="site-footer__column site-footer__contact">
            <h2>Liên hệ</h2>
            <a href="tel:19001234">
              <PhoneInTalkOutlinedIcon fontSize="small" />
              <span>Hotline: 1900 1234 (07:00 – 22:00)</span>
            </a>
            <a href="mailto:support@eatnow.vn">
              <EmailOutlinedIcon fontSize="small" />
              <span>support@eatnow.vn</span>
            </a>
            <span className="site-footer__address">
              <LocationOnOutlinedIcon fontSize="small" />
              <span>EatNow luôn đồng hành cùng bạn</span>
            </span>
          </section>
        </div>

        <div className="site-footer__bottom">
          <p>© {currentYear} EatNow. Mọi quyền được bảo lưu.</p>
          <Link href="/help" className="site-footer__help-link">
            Cần hỗ trợ đơn hàng? Xem hướng dẫn →
          </Link>
        </div>
      </div>
    </footer>
  );
}
