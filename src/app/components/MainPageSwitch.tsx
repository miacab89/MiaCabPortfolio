'use client'
import { startTransition, useOptimistic } from "react";
import { useRouter } from "next/navigation";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";

export function MainPageSwitch ({ isPortfolio }: { isPortfolio: boolean }) {
    const router = useRouter();
    // Moves the switch right away while the next page is still loading
    const [checked, setChecked] = useOptimistic(isPortfolio);

    const handleChange = (showPortfolio: boolean) => {
        startTransition(() => {
            setChecked(showPortfolio);
            router.push(showPortfolio ? "/portfolio" : "/");
        });
    };

    return(
        <div className="flex items-center space-x-2">
            <Switch
                id="curious-switch"
                checked={checked}
                onCheckedChange={handleChange}
                className="data-[state=checked]:bg-slate-400 data-[state=unchecked]:bg-slate-400"
            />
            <Label htmlFor="curious-switch">{checked ? "Switch to Feed" : "Switch to Apps"}</Label>
        </div>
    )
}
