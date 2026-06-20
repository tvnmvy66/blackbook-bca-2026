"use client";

import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Review {
    _id: string;
    rating: number;
    comment: string;
    user: {
        name: string;
        email: string;
        image: string;
    };
    createdAt: string;
    updatedAt: string;
}

const fakeReviews: Review[] = [
    {
        _id: "1",
        rating: 5,
        comment: "Absolutely in love with my new earrings! They are even more beautiful in person. The quality is outstanding and they arrived so quickly. Will definitely be shopping here again.",
        user: { name: "Priya Sharma", email: "priya@example.com", image: "" },
        createdAt: "2024-07-10T10:00:00Z",
        updatedAt: "2024-07-10T10:00:00Z",
    },
    {
        _id: "2",
        rating: 4,
        comment: "The earrings are beautiful and very elegant. My only small issue is that the posts are a bit tricky to handle. Otherwise, they're a wonderful pair and I've received many compliments.",
        user: { name: "Ananya Reddy", email: "ananya@example.com", image: "" },
        createdAt: "2024-07-09T15:30:00Z",
        updatedAt: "2024-07-09T15:30:00Z",
    },
    {
        _id: "3",
        rating: 5,
        comment: "I bought a pair of earrings as a gift for my sister and she adored them. The packaging was so luxurious, it made the gift feel extra special. Thank you for the amazing service!",
        user: { name: "Sameer Verma", email: "sameer@example.com", image: "" },
        createdAt: "2024-07-08T12:00:00Z",
        updatedAt: "2024-07-08T12:00:00Z",
    },
    {
        _id: "4",
        rating: 5,
        comment: "Stunning craftsmanship! The details on the jhumkas are incredible. They have a nice weight to them without being too heavy. Perfect for festive occasions.",
        user: { name: "Ishita Singh", email: "ishita@example.com", image: "" },
        createdAt: "2024-07-07T18:45:00Z",
        updatedAt: "2024-07-07T18:45:00Z",
    },
    {
        _id: "5",
        rating: 3,
        comment: "The design of the earrings is lovely, but the color of the stone was slightly different from what was shown on the website. They're still nice, just not exactly what I expected.",
        user: { name: "Rohan Mehra", email: "rohan@example.com", image: "" },
        createdAt: "2024-07-06T09:20:00Z",
        updatedAt: "2024-07-06T09:20:00Z",
    },
    {
        _id: "6",
        rating: 5,
        comment: "My go-to store for unique earrings. I always find something special here. The customer support is also very helpful and responsive. Highly recommend!",
        user: { name: "Aditi Joshi", email: "aditi@example.com", image: "" },
        createdAt: "2024-07-05T14:00:00Z",
        updatedAt: "2024-07-05T14:00:00Z",
    },
    {
        _id: "7",
        rating: 4,
        comment: "I love the modern take on traditional earring designs. The pair I ordered is very versatile and goes with both Indian and Western outfits. Great quality for the price.",
        user: { name: "Vikram Patel", email: "vikram@example.com", image: "" },
        createdAt: "2024-07-04T11:10:00Z",
        updatedAt: "2024-07-04T11:10:00Z",
    },
    {
        _id: "8",
        rating: 5,
        comment: "The delivery was incredibly fast, and the earrings were packaged so securely. They are delicate and beautiful, exactly as pictured. A fantastic shopping experience.",
        user: { name: "Neha Gupta", email: "neha@example.com", image: "" },
        createdAt: "2024-07-03T20:00:00Z",
        updatedAt: "2024-07-03T20:00:00Z",
    },
    {
        _id: "9",
        rating: 5,
        comment: "I'm so impressed with the quality and design. This has become my favorite pair of earrings. They're so elegant and I feel beautiful wearing them. Worth every penny!",
        user: { name: "Kavya Nair", email: "kavya@example.com", image: "" },
        createdAt: "2024-07-02T13:25:00Z",
        updatedAt: "2024-07-02T13:25:00Z",
    },
    {
        _id: "10",
        rating: 4,
        comment: "A really nice collection of earrings. I found the perfect gift here. The website is easy to navigate and the checkout process was smooth. I'll be back for more.",
        user: { name: "Arjun Desai", email: "arjun@example.com", image: "" },
        createdAt: "2024-07-01T16:00:00Z",
        updatedAt: "2024-07-01T16:00:00Z",
    }
];

const CustomerReviews = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const reviews = fakeReviews;

    const nextReview = () => setActiveIndex((prev) => (prev + 1) % reviews.length);
    const prevReview = () => setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
    
    useEffect(() => {
        const interval = setInterval(nextReview, 5000);
        return () => clearInterval(interval);
    }, [reviews.length]);

    return (
        <section className="bg-[--color-section-lavender] py-24 overflow-hidden">
            <div className="relative mx-auto max-w-[700px] px-4 sm:px-6">
                <div className="text-center mb-12">
                    <h2 className="text-4xl text-black/80">
                        Cherished by Our Customers
                    </h2>
                </div>

                <div className="relative">
                    <div className="relative min-h-[320px] sm:min-h-[280px]">
                        {reviews.map((review, index) => (
                            <div
                                key={review._id}
                                className={cn(
                                    "absolute inset-0 transition-opacity duration-700 ease-in-out",
                                    index === activeIndex ? "opacity-100" : "opacity-0"
                                )}
                            >
                                <div className="bg-white rounded-2xl p-8 border-0 shadow-xl shadow-black/5 text-center">
                                    <div className="mb-4 flex justify-center gap-1">
                                        {[...Array(5)].map((_, i) => (
                                            <Star
                                                key={i}
                                                className={cn(
                                                    "h-5 w-5",
                                                    i < review.rating ? "text-[#D4AF37]" : "text-gray-300"
                                                )}
                                                fill={i < review.rating ? "currentColor" : "none"}
                                            />
                                        ))}
                                    </div>
                                    <p className="mb-6 text-base sm:text-lg leading-relaxed text-black/60">
                                        “{review.comment}”
                                    </p>
                                    <div className="flex flex-col items-center">
                                        <p className="font-medium text-black/80">{review.user.name}</p>
                                        <p className="text-sm text-black/50">
                                            {new Date(review.createdAt).toLocaleDateString("en-IN", {
                                                day: "numeric",
                                                month: "long",
                                                year: "numeric",
                                            })}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 flex items-center justify-center gap-4">
                        <button
                            onClick={prevReview}
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-[--color-accent-purple] text-[--color-accent-purple] transition-colors duration-300 hover:bg-[--color-accent-purple] hover:text-white"
                        >
                            <ChevronLeft className="h-4 w-4" />
                        </button>
                        <div className="flex gap-2.5">
                            {reviews.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setActiveIndex(i)}
                                    className={cn(
                                        "h-2 rounded-full transition-all duration-300",
                                        i === activeIndex ? "w-6 bg-[--color-accent-purple]" : "w-2 bg-gray-300"
                                    )}
                                    aria-label={`Go to slide ${i + 1}`}
                                />
                            ))}
                        </div>
                        <button
                            onClick={nextReview}
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-[--color-accent-purple] text-[--color-accent-purple] transition-colors duration-300 hover:bg-[--color-accent-purple] hover:text-white"
                        >
                            <ChevronRight className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CustomerReviews;
