"use client"

import { useEffect, useState } from "react"
import { toast } from "sonner"

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Loader2, Star } from "lucide-react"
import { useAuth } from "@clerk/nextjs"
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar"
import { useRouter } from "next/navigation"

type Review = {
    _id: string
    user: {
        name: string
        image: string
    }
    rating: number
    comment: string
    createdAt: string
}

type Props = {
    productId: string
}

export default function ProductReviews({ productId }: Props) {
    const [reviews, setReviews] = useState<Review[]>([])
    const [rating, setRating] = useState(5)
    const [hovered, setHovered] = useState<number | null>(null)
    const [comment, setComment] = useState("")
    const [loading, setLoading] = useState(false)
    const [fetching, setFetching] = useState(true)
    const { isSignedIn, getToken } = useAuth();
    const router = useRouter()

    // Fetch reviews
    useEffect(() => {
        const fetchReviews = async () => {
            try {
                const res = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/api/reviews/${productId}`
                )
                if (!res.ok) throw new Error("Failed to fetch reviews")
                const data = await res.json()
                setReviews(data)
            } catch {
                toast.error("Could not load reviews")
            } finally {
                setFetching(false)
            }
        }

        fetchReviews()
    }, [productId])

    const handleSubmit = async () => {
        const token = await getToken();

        if (!rating || !comment.trim()) {
            toast.error("Rating and review is required!")
            return
        }

        try {
            setLoading(true)

            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/reviews/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    productId,
                    rating,
                    comment,
                }),
            })

            if (!res.ok) throw new Error("Failed to submit review")

            const newReview = await res.json()
            setReviews((prev) => [newReview, ...prev])
            setRating(5)
            setComment("")

            toast.success("Review posted 🚀")
        } catch {
            toast.error("Something went wrong")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="mt-12 space-y-8 w-full px-2 max-w-6xl mx-auto">
            <h2 className="text-xl font-semibold tracking-tight">
                Customer Reviews
            </h2>

            {/* Reviews List */}
            <div className="space-y-4">
                {fetching ? (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Fetching customer vibes...
                    </div>
                ) : reviews.length === 0 ? (
                    <p className="text-sm italic text-muted-foreground">
                        No reviews yet — be the first !
                    </p>
                ) : (
                    reviews.map((review) => (
                        <Card
                            key={review._id}
                            className="border-muted/60 bg-background/80 backdrop-blur-md"
                        >
                            <CardContent className=" space-y-3">
                                <div className="flex items-start justify-between">
                                    <div className="flex gap-3">
                                        <Avatar className="h-9 w-9">
                                            <AvatarImage src={review.user.image} alt={review.user.name} />
                                            <AvatarFallback>
                                                {review.user.name?.charAt(0).toUpperCase()}
                                            </AvatarFallback>
                                        </Avatar>

                                        <div>
                                            <p className="font-medium leading-none">
                                                {review.user.name}
                                            </p>

                                            <div className="mt-1 flex gap-1">
                                                {Array.from({ length: 5 }).map((_, i) => (
                                                    <Star
                                                        key={i}
                                                        className={`h-4 w-4 ${i < review.rating
                                                            ? "fill-yellow-400 text-yellow-400"
                                                            : "text-zinc-300"
                                                            }`}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    <span className="text-xs text-muted-foreground">
                                        {new Date(review.createdAt).toLocaleDateString()}
                                    </span>
                                </div>

                                <p className="mt-2 text-sm leading-relaxed text-muted-foreground wrap-break-word">
                                    {review.comment}
                                </p>
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>

            <Separator />

            {/* Write Review */}
            <Card className="my-6 border-muted/60 bg-white/50">
                <CardHeader>
                    <CardTitle className="text-base">
                        Write a review
                    </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                    {/* Rating */}
                    <div className="flex flex-col gap-1">
                        <span className="text-sm font-medium text-muted-foreground">
                            Your rating
                        </span>

                        <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => {
                                const active = hovered
                                    ? star <= hovered
                                    : star <= rating

                                return (
                                    <button
                                        key={star}
                                        type="button"
                                        onMouseEnter={() => setHovered(star)}
                                        onMouseLeave={() => setHovered(null)}
                                        onClick={() => setRating(star)}
                                        className="transition-transform hover:scale-110 focus:outline-none"
                                    >
                                        <Star
                                            className={`h-7 w-7 transition-colors ${active
                                                ? "fill-yellow-400 text-yellow-400"
                                                : "text-zinc-300"
                                                }`}
                                        />
                                    </button>
                                )
                            })}
                        </div>
                    </div>

                    {/* Comment */}
                    <Textarea
                        placeholder="Share your experience…"
                        rows={4}
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                    />
                    {!isSignedIn && (
                        <Button
                            onClick={() => { router.push("/myaccount") }}
                            className="w-full bg-black text-white cursor-pointer"
                        >
                            SignIn to write a Review !
                        </Button>)}
                    {/* Submit */}
                    {isSignedIn && (
                        <Button
                            onClick={handleSubmit}
                            disabled={loading}
                            className="w-full rounded-xl bg-linear-to-r from-zinc-900 to-zinc-700 hover:opacity-90 transition"
                        >
                            {loading && (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            )}
                            Submit review
                        </Button>
                    )}

                </CardContent>
            </Card>
        </div>
    )
}
