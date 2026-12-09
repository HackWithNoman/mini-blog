
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu } from "lucide-react";

import { useSession, signOut } from "@/lib/auth-client";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";

const navLinks = [
  { title: "Home", href: "/" },
  { title: "Blog", href: "/posts" },
  { title: "About", href: "/about" },
];

export default function Navbar() {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  const handleLogout = async () => {
    await signOut();
    router.push("/login");
    router.refresh();
  };

  const isLoggedIn = !!session?.user;

  return (
    <header className="border-b">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold tracking-tight">
          MyBlog<span className="text-primary">.</span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.title}
            </Link>
          ))}
        </div>

        {/* Desktop auth actions */}
        <div className="hidden items-center gap-3 md:flex">
          {!isPending && (
            <>
              {isLoggedIn ? (
                <>
                  <Button variant="outline" asChild>
                    <Link href="/dashboard">Dashboard</Link>
                  </Button>

                  <Button onClick={handleLogout}>
                    Logout
                  </Button>
                </>
              ) : (
                <Button asChild>
                  <Link href="/login">Login</Link>
                </Button>
              )}
            </>
          )}
        </div>

        {/* Mobile navigation */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger render={<Button variant="ghost" size="icon" />}>
              <Menu className="h-5 w-5" />
              <span className="sr-only">Open menu</span>
            </SheetTrigger>

            <SheetContent side="right">
              <div className="mt-8 flex flex-col gap-6">
                {navLinks.map((link) => (
                  <SheetClose
                    key={link.href}
                    render={
                      <Link href={link.href} className="text-lg font-medium" />
                    }
                  >
                    {link.title}
                  </SheetClose>
                ))}

                {!isPending && (
                  <div className="flex flex-col gap-3 border-t pt-6">
                    {isLoggedIn ? (
                      <>
                        <SheetClose
                          render={
                            <Link
                              href="/dashboard"
                              className="text-lg font-medium"
                            />
                          }
                        >
                          Dashboard
                        </SheetClose>

                        <Button
                          variant="outline"
                          onClick={handleLogout}
                        >
                          Logout
                        </Button>
                      </>
                    ) : (
                      <SheetClose
                        render={
                          <Link
                            href="/login"
                            className="text-lg font-medium"
                          />
                        }
                      >
                        Login
                      </SheetClose>
                    )}
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
