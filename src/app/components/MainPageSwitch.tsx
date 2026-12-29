'use client'
import { startTransition, useOptimistic } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Navbar } from "./Navbar";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";

const FEED_PATHS = ["/", "/feed"];

// The URL decides which view is showing, so refresh, back and direct links all work
export function MainPageSwitch () {
    const router = useRouter();
    const isPortfolio = !FEED_PATHS.includes(usePathname() ?? "/");
    // Moves the switch right away while the next page is still loading
    const [checked, setChecked] = useOptimistic(isPortfolio);

    const handleChange = (showPortfolio: boolean) => {
        startTransition(() => {
            setChecked(showPortfolio);
            router.push(showPortfolio ? "/portfolio" : "/");
        });
    };

    return(
        <div className="flex flex-col items-center gap-4 self-center text-white">
            <div className="flex items-center space-x-2">
                <Switch
                    id="curious-switch"
                    checked={checked}
                    onCheckedChange={handleChange}
                    className="data-[state=checked]:bg-slate-400 data-[state=unchecked]:bg-slate-400"
                />
                <Label htmlFor="curious-switch">{checked ? "Switch to Feed" : "Switch to Apps"}</Label>
            </div>
            {isPortfolio && <Navbar/>}
        </div>
    )
}
