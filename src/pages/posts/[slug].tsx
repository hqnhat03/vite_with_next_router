import { useParams } from "react-router"

export default function PostDetail() {
    const params = useParams<{slug: string}>()
    return <h1>Post Detail {params.slug}</h1>
}