import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

const brandColors = [
  { name: "Primer", token: "primary", className: "bg-primary text-primary-foreground" },
  { name: "Aksen", token: "accent", className: "bg-accent text-accent-foreground" },
  { name: "Netral", token: "secondary", className: "bg-secondary text-secondary-foreground" },
  { name: "Latar", token: "background", className: "bg-background text-foreground" },
];

const transactionStatuses = [
  { label: "Berhasil", className: "bg-success/10 text-success" },
  { label: "Menunggu", className: "bg-pending/20 text-pending-foreground" },
  { label: "Gagal", className: "bg-failed/10 text-failed" },
  { label: "Kedaluwarsa", className: "bg-expired/10 text-expired" },
  { label: "Dikembalikan", className: "bg-refunded/10 text-refunded" },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ZuriPay | Sistem desain" },
      {
        name: "description",
        content: "Fondasi warna, tipografi, dan status untuk pengalaman ZuriPay.",
      },
      { property: "og:title", content: "ZuriPay | Sistem desain" },
      {
        property: "og:description",
        content: "Fondasi warna, tipografi, dan status untuk pengalaman ZuriPay.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-lg bg-primary text-sm font-medium text-primary-foreground">
              Z
            </div>
            <div>
              <p className="text-base font-medium">ZuriPay</p>
              <p className="text-xs text-muted-foreground">Sistem desain</p>
            </div>
          </div>
          <p className="hidden text-sm text-muted-foreground sm:block">Fondasi produk · 01 / 04</p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <section className="grid gap-8 py-10 lg:grid-cols-12 lg:items-end lg:py-14">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium uppercase text-primary">ZuriPay / Design system</p>
            <h1 className="mt-4 max-w-3xl text-4xl leading-tight font-medium sm:text-5xl">
              Fondasi visual untuk alur pembayaran.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
              Warna, tipografi, dan status transaksi yang akan dipakai di situs, checkout, dan
              dashboard merchant.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild>
                <a href="#warna">Lihat warna</a>
              </Button>
              <Button asChild variant="outline">
                <a href="#status">Status transaksi</a>
              </Button>
            </div>
          </div>

          <section
            aria-labelledby="transaction-preview-title"
            className="rounded-lg border border-border bg-card p-5 shadow-soft sm:p-6 lg:col-span-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Transaksi masuk</p>
                <h2 id="transaction-preview-title" className="mt-2 text-3xl font-medium tabular-nums">
                  Rp 1.250.000
                </h2>
                <p className="mt-1 text-xs text-muted-foreground">[CONTOH] · QRIS</p>
              </div>
              <span className="rounded-full bg-success/10 px-3 py-1 text-xs font-medium text-success">
                Berhasil
              </span>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-sm">
              <span className="text-muted-foreground">ID pesanan</span>
              <span className="font-medium tabular-nums">ZP-2026-0024 [CONTOH]</span>
            </div>
          </section>
        </section>

        <section id="warna" className="scroll-mt-6 border-t border-border py-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-medium uppercase text-muted-foreground">01 / Palet</p>
              <h2 className="mt-2 text-2xl font-medium">Warna inti</h2>
            </div>
            <p className="text-sm text-muted-foreground">Teal primer · koral aksen · netral bersih</p>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {brandColors.map((color) => (
              <div
                key={color.token}
                className={`flex min-h-24 flex-col justify-between rounded-lg border border-border p-3 ${color.className}`}
              >
                <span className="text-sm font-medium">{color.name}</span>
                <span className="text-xs">--{color.token}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="status" className="scroll-mt-6 border-t border-border py-8">
          <div>
            <p className="text-xs font-medium uppercase text-muted-foreground">02 / Status</p>
            <h2 className="mt-2 text-2xl font-medium">Status transaksi</h2>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {transactionStatuses.map((status) => (
              <span
                key={status.label}
                className={`rounded-full px-3 py-1.5 text-sm font-medium ${status.className}`}
              >
                {status.label}
              </span>
            ))}
          </div>
        </section>

        <section className="grid gap-8 border-t border-border py-8 sm:grid-cols-2">
          <div>
            <p className="text-xs font-medium uppercase text-muted-foreground">03 / Tipografi</p>
            <h2 className="mt-2 text-2xl font-medium">Plus Jakarta Sans</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Dua bobot utama: regular untuk isi, medium untuk penekanan.
            </p>
          </div>
          <div className="border-l-2 border-primary pl-5">
            <p className="text-sm text-muted-foreground">Angka transaksi [CONTOH]</p>
            <p className="mt-2 text-3xl font-medium tabular-nums">Rp 12.450.000</p>
            <p className="mt-2 text-sm text-muted-foreground">Angka memakai tabular-nums agar mudah dibandingkan.</p>
          </div>
        </section>
      </main>
    </div>
  );
}
