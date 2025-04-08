import React from 'react'
import { ModeToggle } from "@/components/ui/mode-toggle";


export default function layout({ children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div>
            <div>
                <div className="absolute left-5 top-5 z-50">
                    <ModeToggle />
                </div>

                {children}
            </div>
        </div>
    )
}
