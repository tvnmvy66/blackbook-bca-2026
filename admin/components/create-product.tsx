"use client"

import { useState } from "react"
import { useAuth } from "@clerk/nextjs"
import type { Product } from "@/types/product"
import { useRouter } from "next/navigation"

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Checkbox } from "@/components/ui/checkbox"


import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

type Variant = {
  productId: string
  color: string
}

type Props = {
  open: boolean
  onClose: () => void
  onCreated: () => void
}

/* ---------------------------------- */
/* Badge Selector Component */
/* ---------------------------------- */
const ADMIN_BADGES = ["Bestseller", "Trending", "New Arrival", "Limited Edition"];

function BadgeSelector({ selected, onChange }: { selected: string[], onChange: (badges: string[]) => void }) {
    const handleToggle = (badge: string, checked: boolean) => {
        const next = checked
            ? [...selected, badge]
            : selected.filter(b => b !== badge);
        onChange(next);
    };

    return (
        <div className="space-y-3">
            <Label>Admin Badges</Label>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                {ADMIN_BADGES.map(badge => (
                    <div key={badge} className="flex items-center gap-2">
                        <Checkbox
                            id={`badge-create-${badge}`}
                            checked={selected.includes(badge)}
                            onCheckedChange={(checked) => handleToggle(badge, !!checked)}
                        />
                        <Label htmlFor={`badge-create-${badge}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            {badge}
                        </Label>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ---------------------------------- */
/* Image Upload Component */
/* ---------------------------------- */
function ImageUpload({
  label,
  values,
  onChange,
  single = false,
}: {
  label: string
  values: string[]
  onChange: React.Dispatch<React.SetStateAction<string[]>>
  single?: boolean
}) {
  const handleUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return

    const maxFiles = single ? 1 : 5
    const selectedFiles = Array.from(files).slice(0, maxFiles)

    for (const file of selectedFiles) {
      const formData = new FormData()
      formData.append("image", file) // MUST match multer key

      const res = await fetch(
        `https://cdn.amsjulora.in/api/upload-image`,
        {
          method: "POST",
          body: formData,
        }
      )

      if (!res.ok) {
        console.error("Upload failed")
        continue
      }

      const data = await res.json()

      if (single) {
        onChange([data.url]) // 🔥 force ONLY ONE
      } else {
        onChange(prev => [...prev, data.url])
      }
    }
  }

  return (
    <div className="space-y-2">
      <Label>{label}</Label>

      {values.length > 0 && (
        <div className="grid grid-cols-2 gap-2">
          {values.map((url, i) => (
            <div key={i} className="relative">
              <img
                src={url}
                className="h-40 w-full rounded-lg border object-cover"
              />
              <button
                type="button"
                className="absolute right-1 top-1 rounded-full bg-black/70 px-2 text-xs text-white"
                onClick={() =>
                  onChange(values.filter((_, idx) => idx !== i))
                }
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Hidden file input */}
      <input
        type="file"
        accept="image/*"
        multiple={!single}
        hidden
        id={`image-upload-${label}`}
        onChange={e => handleUpload(e.target.files)}
      />

      <Button
        type="button"
        variant="outline"
        onClick={() =>
          document
            .getElementById(`image-upload-${label}`)
            ?.click()
        }
      >
        Upload {label}
      </Button>
    </div>
  )
}





export function CreateProductModal({
  open,
  onClose,
  onCreated,
}: Props) {
  const { getToken } = useAuth()
  const router = useRouter()

  const [name, setName] = useState("")
  const [price, setPrice] = useState<number>(0)
  const [originalPrice, setOriginalPrice] = useState<number | undefined>()
  const [stock, setStock] = useState<number>(0)
  const [badges, setBadges] = useState<string[]>([])
  const [description, setDescription] = useState("")
  const [about, setAbout] = useState("")
  const [highlights, setHighlights] = useState<string[]>([])
  const [range, setRange] = useState<Product["range"]>("medium")
  const [isNew, setIsNew] = useState(false)
  const [soldout, setSoldout] = useState(false)
  const [category, setCategory] = useState("")
  const [subcategory, setSubcategory] = useState("")
  const [collections, setCollections] = useState("")

  const [primaryImage, setPrimaryImage] = useState("")
  const [secondaryImages, setSecondaryImages] = useState<string[]>([])

  const [variant, setVariant] = useState<Variant[]>([])

  const handleCreate = async () => {
    if (!name.trim() || price <= 0 || !primaryImage) {
      alert("Name, price, and primary image are required")
      return
    }

    try {
      const token = await getToken()

      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/products`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name,
          price,
          originalPrice,
          stock,
          badges,
          description,
          about,
          image: primaryImage,
          images: [primaryImage, ...secondaryImages],
          highlights: highlights.filter(Boolean),
          range,
          new: isNew,
          soldout,
          category,
          subcategory,
          collections,
          variant: variant.filter(v => v.color && v.productId),
        }),
      })

      onCreated()
      onClose()
      router.refresh()
    } catch (err) {
      console.error("Create product failed", err)
    }
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-2 sm:p-6">
      <Card className="w-full max-w-6xl h-[90vh] flex flex-col overflow-hidden">

        {/* HEADER */}
        <CardHeader className="border-b">
          <CardTitle>Create Product</CardTitle>
        </CardHeader>

        {/* CONTENT */}
        <CardContent className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {/* LEFT */}
            <div className="space-y-4">
              <div>
                <Label>Product Name</Label>
                <Input value={name} onChange={e => setName(e.target.value)} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Sale Price</Label>
                  <Input
                    type="number"
                    min={0}
                    value={price}
                    onChange={e => setPrice(Number(e.target.value))}
                  />
                </div>
                <div>
                  <Label>Original Price</Label>
                  <Input
                    type="number"
                    min={0}
                    value={originalPrice}
                    onChange={e => setOriginalPrice(Number(e.target.value))}
                    placeholder="e.g., 1999"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                    <Label>Stock</Label>
                    <Input
                      type="number"
                      min={0}
                      value={stock}
                      onChange={e => setStock(Number(e.target.value))}
                    />
                </div>
                <div>
                  <Label>Price Range</Label>
                  <Select value={range} onValueChange={v => setRange(v as Product["range"])}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* IMAGES */}
              <ImageUpload
                label="Primary Image"
                values={primaryImage ? [primaryImage] : []}
                single
                onChange={(imgs:any) => setPrimaryImage(imgs ? imgs[0] : "")}
              />
              <ImageUpload
                label="Secondary Images"
                values={secondaryImages}
                onChange={setSecondaryImages}
              />


              {/* VARIANTS */}
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">Variants</Label>

                {variant.map((v, index) => (
                  <div key={index} className="flex gap-2">
                    <Select
                      value={v.color}
                      onValueChange={(value) => {
                        const next = [...variant]
                        next[index].color = value
                        setVariant(next)
                      }}
                    >
                      <SelectTrigger className="w-32">
                        <SelectValue placeholder="Color" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="silver">Silver</SelectItem>
                        <SelectItem value="gold">Gold</SelectItem>
                        <SelectItem value="rose gold">Rose Gold</SelectItem>
                        <SelectItem value="ruby">Ruby</SelectItem>
                        <SelectItem value="emerald">Emerald</SelectItem>
                        <SelectItem value="sapphire">Sapphire</SelectItem>
                        <SelectItem value="pearl">Pearl</SelectItem>
                        <SelectItem value="diamond">Diamond</SelectItem>
                        <SelectItem value="amethyst">Amethyst</SelectItem>
                      </SelectContent>
                    </Select>

                    <Input
                      value={v.productId}
                      onChange={(e) => {
                        const next = [...variant]
                        next[index].productId = e.target.value
                        setVariant(next)
                      }}
                      placeholder="Product ID"
                    />

                    <Button
                      variant="destructive"
                      size="icon"
                      onClick={() =>
                        setVariant(prev => prev.filter((_, i) => i !== index))
                      }
                    >
                      ✕
                    </Button>
                  </div>
                ))}

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setVariant(prev => [...prev, { color: "silver", productId: "" }])
                  }
                >
                  + Add Variant
                </Button>
              </div>
            </div>

            {/* RIGHT */}
            <div className="space-y-4">
              <div>
                <Label>Description</Label>
                <Textarea value={description} onChange={e => setDescription(e.target.value)} />
              </div>

              <div>
                <Label>About</Label>
                <Textarea value={about} onChange={e => setAbout(e.target.value)} />
              </div>

              {/* HIGHLIGHTS */}
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">Highlights</Label>

                {highlights.map((h, i) => (
                  <div key={i} className="flex gap-2">
                    <Input
                      value={h}
                      onChange={e =>
                        setHighlights(prev =>
                          prev.map((v, idx) => (idx === i ? e.target.value : v))
                        )
                      }
                    />
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() =>
                        setHighlights(prev => prev.filter((_, idx) => idx !== i))
                      }
                    >
                      ✕
                    </Button>
                  </div>
                ))}

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setHighlights(prev => [...prev, ""])}
                >
                  + Add Highlight
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <Input placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} />
                <Input placeholder="Subcategory" value={subcategory} onChange={e => setSubcategory(e.target.value)} />
                <Input placeholder="Collection" value={collections} onChange={e => setCollections(e.target.value)} />
              </div>

              <BadgeSelector selected={badges} onChange={setBadges} />

              <div className="flex justify-between pt-4">
                <Label>New Product (Legacy)</Label>
                <Switch checked={isNew} onCheckedChange={setIsNew} />
              </div>

              <div className="flex justify-between">
                <Label>Sold Out</Label>
                <Switch checked={soldout} onCheckedChange={setSoldout} />
              </div>
            </div>
          </div>
        </CardContent>

        {/* FOOTER */}
        <CardFooter className="border-t flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleCreate}>Create Product</Button>
        </CardFooter>
      </Card>
    </div>
  )
}
