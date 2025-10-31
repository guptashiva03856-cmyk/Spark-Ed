"use client";

import { useAuth } from "@/hooks/useAuth";
import { Badge } from "@/components/ui/badge";

export default function UserRoleSwitcher() {
    const { userData, switchUserRole } = useAuth();

    if (!switchUserRole) {
        return null;
    }

    return (
        <button onClick={switchUserRole} title="Switch user role (Dev Tool)">
            <Badge variant="destructive" className="cursor-pointer capitalize">
                {userData?.role}
            </Badge>
        </button>
    )
}
