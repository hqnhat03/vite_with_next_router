import type { ReactElement } from "react"
import { useParams } from "react-router"

export default function Tags(): ReactElement {
    const params = useParams<{slug: string}>()
    return <h1>Tags {params.slug}</h1>
}