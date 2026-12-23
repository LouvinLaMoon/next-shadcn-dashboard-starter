import Link from "next/link";
import { currentUser } from "@clerk/nextjs/server";
import Link from "next/link";
import { currentUser } from "@clerk/nextjs/server";

export default async function FarooqDashboard() {
  const user = await currentUser();

  const name = user?.firstName || "Developer";

  const menus = [
    {
      title: "Manajemen Proyek",
      description: "Kelola proyek dan pekerjaan",
      href: "/dashboard/kanban",
    },
    {
      title: "Pengguna",
      description: "Kelola pengguna aplikasi",
      href: "/dashboard/users",
    },
    {
      title: "Pengaturan Akun",
      description: "Kelola profil dan keamanan",
      href: "/dashboard/profile",
    },
  ];

  return (
    <main className="space-y-8 p-6">

      <div className="rounded-xl border bg-card p-6">
        <h1 className="text-3xl font-bold">
          Selamat Datang, {name}!
        </h1>

        <p className="mt-2 text-muted-foreground">
          Farooq Dev Project Dashboard
        </p>
      </div>

      <div>
        <h2 className="mb-4 text-xl font-semibold">
          Informasi Aplikasi
        </h2>

        <div className="grid gap-4 md:grid-cols-3">
          {[
            "Next.js",
            "Cloudflare Workers",
            "Clerk Authentication",
          ].map((item) => (
            <div
              key={item}
              className="rounded-xl border bg-card p-6"
            >
              <p className="font-semibold">{item}</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Teknologi Farooq Dev Project
              </p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-xl font-semibold">
          Akses Cepat
        </h2>

        <div className="grid gap-4 md:grid-cols-3">
          {menus.map((menu) => (
            <Link
              key={menu.title}
              href={menu.href}
              className="rounded-xl border bg-card p-6 transition hover:bg-accent"
            >
              <h3 className="font-semibold">
                {menu.title}
              </h3>

              <p className="mt-2 text-sm text-muted-foreground">
                {menu.description}
              </p>
            </Link>
          ))}
        </div>
      </div>

    </main>
  );
}
