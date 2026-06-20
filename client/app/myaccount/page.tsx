"use client";

import React, { useEffect, useState } from "react";
import { SignIn, useUser } from "@clerk/nextjs";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { User, Send } from "lucide-react";
import { useRouter } from "next/navigation";

/* ---------------- schema ---------------- */

const addressSchema = z.object({
  line1: z.string().min(5, "Address is required").max(100, "too long"),
  line2: z.string().optional(),
  landmark: z.string().optional(),
  city: z.string().min(1, "City is required").max(100, "too long"),
  state: z.string().min(1, "State is required").max(100, "too long"),
  pin: z.string().regex(/^\d{6}$/, "PIN must be 6 digits").max(100, "too long"),
});

const schema = z.object({
  phone: z.string().regex(/^\d{10}$/, "Phone must be 10 digits"),
  address: addressSchema,
});

type FormData = z.infer<typeof schema>;

/* ---------------- component ---------------- */

export default function MyAccountCard() {
  const { user, isLoaded, isSignedIn } = useUser();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  /* ---------------- hydrate ---------------- */

  useEffect(() => {
    if (!isLoaded || !isSignedIn) return;

    try {
      const meta: any = user?.unsafeMetadata;
      if (!meta) return;

      reset({
        phone: (meta.phone as string) ?? "",
        address: {
          line1: meta.address?.line1 ?? "",
          line2: meta.address?.line2 ?? "",
          landmark: meta.address?.landmark ?? "",
          city: meta.address?.city ?? "",
          state: meta.address?.state ?? "",
          pin: meta.address?.pin ?? "",
        },
      });
    } catch {
      setError("Failed to load profile data");
    }
  }, [isLoaded, isSignedIn, reset, user]);

  /* ---------------- guards ---------------- */

  if (!isLoaded)
    return (
      <div className="h-screen flex items-center justify-center">
        <p className="text-sm text-gray-500">Loading account…</p>
      </div>
    );

  if (!isSignedIn)
    return (
      <div className="h-screen flex items-center justify-center w-full">
        <SignIn routing="hash" />
      </div>
    );

  /* ---------------- submit ---------------- */

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setError(null);

    try {
      await user.update({
        unsafeMetadata: {
          phone: data.phone,
          address: data.address,
          onboardingCompleted: true,
        },
      });

      localStorage.setItem(
        "userInfo",
        JSON.stringify({
          email: user.primaryEmailAddress?.emailAddress,
          name: user.fullName,
          picture: user.imageUrl,
          phone: data.phone,
          address: data.address,
        })
      );

      router.push("/checkout");
    } catch {
      setError("Could not save changes. Try again.");
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- ui ---------------- */

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[--color-grad-section-from] p-2">
      <Card className="w-full max-w-xl rounded-2xl border-[--color-accent-purple]/50 shadow-xl backdrop-blur">

        {/* Header */}
        <CardHeader className="text-center space-y-2">
          <div className="flex justify-center">
            <img
              src={user.imageUrl}
              alt="profile"
              className="w-24 h-24 rounded-full ring-4 ring-[--color-accent-purple]/50 shadow-md"
            />
          </div>

          <CardTitle className="flex justify-center items-center gap-2 text-2xl font-semibold">
            <User className="w-6 h-6" />
            My Account
          </CardTitle>

          <p className="text-sm text-zinc-500">
            Update your contact & delivery details
          </p>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Error */}
          {error && (
            <div className="rounded-xl bg-red-50 border border-red-200 text-red-600 px-4 py-2 text-sm">
              {error}
            </div>
          )}

          {/* Personal Info */}
          <div className="space-y-3">
            <p className="text-sm font-semibold text-zinc-600">Personal Info</p>

            <Input
              value={user.fullName ?? ""}
              disabled
              className="bg-[--color-section-light]/50"
            />

            <Input
              value={user.primaryEmailAddress?.emailAddress ?? ""}
              disabled
              className="bg-[--color-section-light]/50"
            />

            <Input
              placeholder="Phone number"
              {...register("phone")}
            />
            {errors.phone && (
              <p className="text-xs text-red-500">{errors.phone.message}</p>
            )}
          </div>

          {/* Address */}
          <div className="space-y-3">
            <p className="text-sm font-semibold text-zinc-600">
              Shipping Address
            </p>

            <Input placeholder="Address line 1" {...register("address.line1")} />
            {errors.address?.line1 && (
              <p className="text-xs text-red-500">
                {errors.address.line1.message}
              </p>
            )}

            <Input placeholder="Address line 2 (optional)" {...register("address.line2")} />
            <Input placeholder="Landmark (optional)" {...register("address.landmark")} />

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Input placeholder="City" {...register("address.city")} />
                {errors.address?.city && (
                  <p className="text-xs text-red-500">
                    {errors.address.city.message}
                  </p>
                )}
              </div>

              <div>
                <Input placeholder="State" {...register("address.state")} />
                {errors.address?.state && (
                  <p className="text-xs text-red-500">
                    {errors.address.state.message}
                  </p>
                )}
              </div>
            </div>

            <Input placeholder="PIN Code" {...register("address.pin")} />
            {errors.address?.pin && (
              <p className="text-xs text-red-500">
                {errors.address.pin.message}
              </p>
            )}
          </div>

          {/* Action */}
          <Button
            onClick={handleSubmit(onSubmit)}
            disabled={loading}
            className="w-full h-12 rounded-xl bg-[#C8A2C8] text-white text-base font-semibold hover:bg-[#9F6BA0] transition"
          >
            {loading ? "Saving changes…" : "Save Changes"}
            <Send className="w-4 h-4 ml-2" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );

}
