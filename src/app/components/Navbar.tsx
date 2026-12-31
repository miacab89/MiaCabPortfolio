'use client'
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
} from "@/app/components/ui/navigation-menu";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
    { href: "/", label: "News Feed" },
    { href: "/about", label: "About" },
    { href: "/music", label: "Music" },
    { href: "/finance", label: "Finance" },
    { href: "/weather", label: "Weather" },
];

export function Navbar() {
    const pathname = usePathname() ?? "/";
    // /feed shows the same news feed as the home page
    const currentHref = pathname === "/feed" ? "/" : pathname;

    return(
        <header className="flex w-full flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-slate-600 px-4 py-3 text-white sm:px-8">
            <h1 className="text-xl font-semibold text-slate-200 sm:text-2xl">
                <Link href="/" className="flex items-center gap-2">
                    <Image alt="" width={36} height={36} src="/potion.png"/>
                    . curiousfeed .
                </Link>
            </h1>
            {/* On small screens the links wrap onto their own row below the title */}
            <NavigationMenu className="max-w-none basis-full md:max-w-max md:basis-auto">
                <NavigationMenuList className="flex-wrap gap-0 sm:gap-1">
                    {LINKS.map(({ href, label }) => (
                        <NavigationMenuItem key={href}>
                            <NavigationMenuLink asChild active={currentHref === href} className="px-1.5 whitespace-nowrap sm:px-2 data-active:bg-accent data-active:text-accent-foreground">
                                <Link href={href}>{label}</Link>
                            </NavigationMenuLink>
                        </NavigationMenuItem>
                    ))}
                </NavigationMenuList>
            </NavigationMenu>
        </header>
    )
}
