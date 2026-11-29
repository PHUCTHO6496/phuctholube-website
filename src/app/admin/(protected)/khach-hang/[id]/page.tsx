import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { COURSES } from "@/content/academy";
import { compare, isEquipmentKind, type OptionInputs, type SharedInputs } from "@/lib/cost-calculator";
import { resendInvite, setCustomerStatus, updateCustomer } from "@/lib/actions/admin-customers";

const KIND_LABEL: Record<string, string> = {
  compressor: "Máy nén khí",
  gearbox: "Hộp số công nghiệp",
  hydraulic: "Hệ thống thủy lực",
  grease: "Mỡ bôi trơn ổ đỡ",
  fleet: "Đội xe",
};

function formatDate(date: Date | null) {
  if (!date) return "—";
  return new Intl.DateTimeFormat("vi-VN", {
    dateStyle: "short",
    timeStyle: "short",
    timeZone: "Asia/Ho_Chi_Minh",
  }).format(date);
}

const vnd = (v: number) => `${Math.round(v).toLocaleString("vi-VN")} đ`;
const field = "mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none";

export default async function AdminCustomerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const customer = await prisma.customer.findUnique({
    where: { id },
    include: {
      progress: { orderBy: { completedAt: "desc" } },
      estimates: { orderBy: { updatedAt: "desc" } },
    },
  });
  if (!customer) notFound();

  const titleOf = (course: string, lesson: string) => {
    const c = COURSES.find((x) => x.slug === course);
    return `${c?.title ?? course} — ${c?.lessons.find((l) => l.slug === lesson)?.title ?? lesson}`;
  };

  return (
    <div className="max-w-5xl">
      <Link href="/admin/khach-hang" className="text-sm text-blue-900 hover:underline">
        ← Khách hàng học viện
      </Link>
      <h1 className="mt-2 text-2xl font-bold text-slate-900">{customer.name}</h1>
      <p className="mt-1 text-sm text-slate-500">
        {customer.email} · Đăng nhập gần nhất: {formatDate(customer.lastLoginAt)} · Tạo lúc {formatDate(customer.createdAt)}
      </p>

      <section className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
        <form action={updateCustomer} className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <input type="hidden" name="id" value={customer.id} />
          <div>
            <label className="block text-sm font-medium text-slate-700">Họ tên</label>
            <input name="name" defaultValue={customer.name} required className={field} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Công ty</label>
            <input name="company" defaultValue={customer.company ?? ""} className={field} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Điện thoại</label>
            <input name="phone" defaultValue={customer.phone ?? ""} className={field} />
          </div>
          <div className="sm:col-span-3">
            <button className="rounded-md bg-blue-900 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800">
              Lưu thông tin
            </button>
          </div>
        </form>
        <div className="mt-4 flex flex-wrap gap-3 border-t border-slate-100 pt-4">
          <form action={setCustomerStatus}>
            <input type="hidden" name="id" value={customer.id} />
            <input type="hidden" name="status" value={customer.status === "active" ? "disabled" : "active"} />
            <button
              className={
                customer.status === "active"
                  ? "rounded-md border border-red-300 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50"
                  : "rounded-md border border-green-300 px-4 py-2 text-sm font-semibold text-green-700 hover:bg-green-50"
              }
            >
              {customer.status === "active" ? "Khóa tài khoản" : "Mở lại tài khoản"}
            </button>
          </form>
          {customer.status === "active" && (
            <form action={resendInvite}>
              <input type="hidden" name="id" value={customer.id} />
              <button className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                {customer.invitedAt ? "Gửi lại lời mời" : "Gửi lời mời"}
              </button>
            </form>
          )}
        </div>
      </section>

      <section className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-base font-bold text-slate-900">Bài đã học ({customer.progress.length})</h2>
        {customer.progress.length === 0 ? (
          <p className="mt-2 text-sm text-slate-500">Chưa học bài nào.</p>
        ) : (
          <ul className="mt-3 divide-y divide-slate-100 text-sm">
            {customer.progress.map((p) => (
              <li key={p.id} className="flex justify-between gap-4 py-2">
                <span>{titleOf(p.courseSlug, p.lessonSlug)}</span>
                <span className="shrink-0 text-slate-500">
                  {p.quizScore !== null ? `Kiểm tra ${p.quizScore}% · ` : ""}
                  {formatDate(p.completedAt)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-base font-bold text-slate-900">Kết quả tính đã lưu ({customer.estimates.length})</h2>
        {customer.estimates.length === 0 ? (
          <p className="mt-2 text-sm text-slate-500">Chưa lưu kết quả nào.</p>
        ) : (
          <ul className="mt-3 divide-y divide-slate-100 text-sm">
            {customer.estimates.map((e) => {
              const inputs = e.inputs as { shared: SharedInputs; current: OptionInputs; proposed: OptionInputs };
              const result = isEquipmentKind(e.kind)
                ? compare(e.kind, inputs.shared, inputs.current, inputs.proposed)
                : null;
              return (
                <li key={e.id} className="py-2">
                  <p className="font-semibold text-slate-900">{e.title}</p>
                  <p className="text-slate-600">
                    {KIND_LABEL[e.kind] ?? e.kind} · {inputs.current.product || "(chưa chọn)"} →{" "}
                    {inputs.proposed.product || "(chưa chọn)"}
                    {result &&
                      ` · Hiện tại ${vnd(result.currentFleet)}, so sánh ${vnd(result.proposedFleet)}, chênh ${vnd(result.savingFleet)}`}
                  </p>
                  <p className="text-xs text-slate-500">Cập nhật {formatDate(e.updatedAt)}</p>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
