import { Button } from '@/components/ui/button'
import Link from 'next/link'
import React from 'react'

export default function page() {
    return (
        <div>
            Dashboard
            <p></p>
            <Button asChild><Link href={'/'}>Home</Link></Button>
        <br />

            <Link href={'/'}><Button variant={"destructive"}>Home</Button></Link>

        </div>
    )
}
