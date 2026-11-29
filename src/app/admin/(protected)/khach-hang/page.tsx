import Link from "next/link";
import { prisma } from "@/lib/db";
import { COURSES } from "@/content/academy";
import { InviteCustomerForm } from "@/components/admin/InviteCustomerForm";
import { resendInvite } from "@/lib/actions/admin-customers";

function formatDate(date: Date | null) {
  if (!date) return "—";
  return new Intl.DateTimeFormat("vi-VN", {
    dateStyle: "short",
    timeStyle: "short",
    timeZone: "Asia/Ho_Chi_Minh",
  }).format(date);
}

export default async function AdminCustomersPage() {
  const customers = await prisma.customer.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { progress: true, estimates: true } } },
  });
  const totalLessons = COURSES.filter((c) => c.status === "published").reduce((n, c) => n + c.lessons.length, 0);
  const inReview = COURSES.filter((c) => c.status === "review");

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Khách hàng học viện</h1>
      <p className="mt-1 text-sm text-slate-500">
        Tài khoản dùng Học viện Bôi trơn và công cụ tính chi phí. Khách đăng nhập bằng mã gửi qua email, không có mật khẩu.
      </p>

      {inReview.length > 0 && (
        <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Khóa học đang chờ duyệt (khách chưa thấy):{" "}
          {inReview.map((c, i) => (
            <span key={c.slug}>
              {i > 0 && ", "}
              <Link href={`/hoc-vien/${c.slug}`} target="_blank" className="font-semibold underline">
                {c.title}
              </Link>
            </span>
          ))}
          . Mở để đọc duyệt; báo lại khi đã duyệt để mở cho khách.
        </div>
      )}

      <section className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-base font-bold text-slate-900">Mời khách mới</h2>
        <p className="mt-1 text-xs text-slate-500">
          Yêu cầu tài khoản từ trang Học viện nằm trong mục Liên hệ (dòng bắt đầu bằng “[Yêu cầu tài khoản Học viện Bôi trơn]”).
        </p>
        <div className="mt-4">
          <InviteCustomerForm />
        </div>
      </section>

      {customers.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-slate-300 p-12 text-center text-slate-400">
          Chưa có khách hàng nào.
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3 font-semibold">Khách hàng</th>
                <th className="px-4 py-3 font-semibold">Email</th>
                <th className="px-4 py-3 font-semibold">Trạng thái</th>
                <th className="px-4 py-3 font-semibold">Đăng nhập gần nhất</th>
                <th className="px-4 py-3 font-semibold">Bài đã học</th>
                <th className="px-4 py-3 font-semibold">Kết quả đã lưu</th>
                <th className="px-4 py-3 font-semibold" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {customers.map((c) => (
                <tr key={c.id}>
                  <td className="px-4 py-3">
                    <Link href={`/admin/khach-hang/${c.id}`} className="font-semibold text-blue-900 hover:underline">
                      {c.name}
                    </Link>
                    {c.company && <p className="text-xs text-slate-500">{c.company}</p>}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{c.email}</td>
                  <td className="px-4 py-3">
                    <span
                      className={
                        c.status === "active"
                          ? "rounded-full bg-green-50 px-2 py-0.5 text-xs font-semibold text-green-700"
                          : "rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-500"
                      }
                    >
                      {c.status === "active" ? "Đang dùng" : "Đã khóa"}
                    </span>
                    <p className="mt-1 text-xs text-slate-500">
                      {c.invitedAt ? `Mời lúc ${formatDate(c.invitedAt)}` : "Chưa gửi lời mời"}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{formatDate(c.lastLoginAt)}</td>
                  <td className="px-4 py-3 text-slate-600">
                    {c._count.progress}
                    {totalLessons > 0 && ` / ${totalLessons}`}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{c._count.estimates}</td>
                  <td className="px-4 py-3">
                    {c.status === "active" && (
                      <form action={resendInvite}>
                        <input type="hidden" name="id" value={c.id} />
                        <button className="text-xs font-semibold text-blue-900 hover:underline">
                          {c.invitedAt ? "Gửi lại lời mời" : "Gửi lời mời"}
                        </button>
                      </form>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
