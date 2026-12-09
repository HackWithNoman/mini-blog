import Link from "next/link";
import { cacheLife } from "next/cache";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

const Footer = async () => {
  const year = await getCurrentYear();

  return (
    <footer className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row">
      <p>© {year} MyBlog. All rights reserved.</p>
      <Link href="/posts" className="hover:text-foreground">
        Browse articles
      </Link>
    </footer>
  );
};

export default Footer;
