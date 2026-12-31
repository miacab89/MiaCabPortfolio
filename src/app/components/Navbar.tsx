'use client'
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
} from "@/app/components/ui/navigation-menu";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
    { href: "/about", label: "About" },
    { href: "/music", label: "Music" },
    { href: "/finance", label: "Finance" },
    { href: "/weather", label: "Weather" },
];

export function Navbar() {
    const pathname = usePathname();

    return(
        <div className="text-white">
            <NavigationMenu>
                <NavigationMenuList>
                    {LINKS.map(({ href, label }) => (
                        <NavigationMenuItem key={href}>
                            <NavigationMenuLink asChild active={pathname === href} className="data-active:bg-accent data-active:text-accent-foreground">
                                <Link href={href}>{label}</Link>
                            </NavigationMenuLink>
                        </NavigationMenuItem>
                    ))}
                </NavigationMenuList>
            </NavigationMenu>
        </div>
    )
}
