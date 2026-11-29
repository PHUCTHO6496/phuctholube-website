import "server-only";
import { sendCustomerEmail, escapeHtml } from "@/lib/email";
import { SITE_URL } from "@/lib/constants";
import { CODE_TTL_MINUTES } from "@/lib/customer-auth";

const ACADEMY = "Học viện Bôi trơn Phúc Thọ";

function layout(body: string) {
  return `<div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;color:#0f172a;line-height:1.6">
  <div style="background:#172554;color:#fff;padding:16px 20px;border-radius:8px 8px 0 0;font-weight:bold">${ACADEMY}</div>
  <div style="border:1px solid #e2e8f0;border-top:0;padding:20px;border-radius:0 0 8px 8px">${body}
  <p style="margin-top:24px;font-size:12px;color:#64748b">Dầu Nhớt Phúc Thọ · 078 606 0496 · <a href="${SITE_URL}" style="color:#1e3a8a">phuctholube.com</a></p></div></div>`;
}

export async function sendLoginCodeEmail(to: string, name: string, code: string) {
  return sendCustomerEmail({
    to,
    subject: `Mã đăng nhập ${ACADEMY}: ${code}`,
    text: `Chào ${name},\n\nMã đăng nhập của Anh/Chị là: ${code}\nMã có hiệu lực trong ${CODE_TTL_MINUTES} phút.\n\nNếu Anh/Chị không yêu cầu mã này, hãy bỏ qua email.\n\nDầu Nhớt Phúc Thọ`,
    html: layout(`<p>Chào ${escapeHtml(name)},</p>
      <p>Mã đăng nhập của Anh/Chị là:</p>
      <p style="font-size:30px;font-weight:bold;letter-spacing:6px;margin:8px 0">${code}</p>
      <p>Mã có hiệu lực trong ${CODE_TTL_MINUTES} phút. Nếu Anh/Chị không yêu cầu mã này, hãy bỏ qua email.</p>`),
  });
}

export async function sendInviteEmail(to: string, name: string) {
  const url = `${SITE_URL}/hoc-vien/dang-nhap?email=${encodeURIComponent(to)}`;
  return sendCustomerEmail({
    to,
    subject: `Phúc Thọ mời Anh/Chị tham gia ${ACADEMY}`,
    text: `Chào ${name},\n\nDầu Nhớt Phúc Thọ đã tạo tài khoản ${ACADEMY} cho Anh/Chị. Tài khoản gồm các khóa học về bôi trơn và ma sát học, cùng công cụ tính chi phí vận hành dầu nhớt cho thiết bị.\n\nĐăng nhập tại: ${url}\nAnh/Chị chỉ cần nhập email này, hệ thống sẽ gửi mã đăng nhập — không cần mật khẩu.\n\nDầu Nhớt Phúc Thọ`,
    html: layout(`<p>Chào ${escapeHtml(name)},</p>
      <p>Dầu Nhớt Phúc Thọ đã tạo tài khoản <strong>${ACADEMY}</strong> cho Anh/Chị. Tài khoản gồm:</p>
      <ul><li>Các khóa học về bôi trơn và ma sát học dành cho kỹ thuật viên, kỹ sư bảo trì;</li>
      <li>Công cụ tính chi phí vận hành dầu nhớt, lưu và so sánh các phương án cho từng thiết bị.</li></ul>
      <p><a href="${url}" style="display:inline-block;background:#f59e0b;color:#fff;padding:10px 20px;border-radius:6px;text-decoration:none;font-weight:bold">Đăng nhập học viện</a></p>
      <p style="font-size:13px;color:#475569">Anh/Chị chỉ cần nhập email này, hệ thống sẽ gửi mã đăng nhập — không cần mật khẩu.</p>`),
  });
}
