"use client"

import { useEffect, useState } from "react"
import type { Product } from "@/types/product"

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

type Props = {
  open: boolean
  product: Product
  onClose: () => void
  onSave: (update: Partial<Product>) => void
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
                            id={`badge-${badge}`}
                            checked={selected.includes(badge)}
                            onCheckedChange={(checked) => handleToggle(badge, !!checked)}
                        />
                        <Label htmlFor={`badge-${badge}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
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

export function EditProductModal({
  open,
  product,
  onClose,
  onSave,
}: Props) {
  const [name, setName] = useState(product.name)
  const [price, setPrice] = useState(product.price)
  const [originalPrice, setOriginalPrice] = useState(product.originalPrice)
  const [stock, setStock] = useState(product.stock)
  const [badges, setBadges] = useState(product.badges || [])
  const [variant, setVariant] = useState(product.variant)
  const [description, setDescription] = useState(product.description)
  const [about, setAbout] = useState(product.about)
  const [highlights, setHighlights] = useState(product.highlights)
  const [range, setRange] = useState<Product["range"]>(product.range)
  const [isNew, setIsNew] = useState(product.new)
  const [soldout, setSoldout] = useState(product.soldout)
  const [category, setCategory] = useState(product.category || "")
  const [subcategory, setSubcategory] = useState(product.subcategory || "")
  const [collections, setCollections] = useState(product.collections || "")
  const [image, setImage] = useState(product.image)
  const [images, setImages] = useState<string[]>(product.images || [])

  const [primaryImage, setPrimaryImage] = useState("")
  const [secondaryImage, setSecondaryImage] = useState<string[]>([])

  useEffect(() => {
    setName(product.name)
    setPrice(product.price)
    setOriginalPrice(product.originalPrice)
    setStock(product.stock)
    setBadges(product.badges || [])
    setVariant(product.variant)
    setDescription(product.description)
    setAbout(product.about)
    setHighlights(product.highlights)
    setRange(product.range)
    setIsNew(product.new)
    setSoldout(product.soldout)
    setCategory(product.category || "")
    setSubcategory(product.subcategory || "")
    setCollections(product.collections || "")
    setPrimaryImage(product.image)
    setSecondaryImage(product.images)
  }, [product])

  const handleSave = () => {
    onSave({
      name,
      price: Number(price),
      originalPrice: Number(originalPrice),
      stock: Number(stock),
      badges,
      variant,
      description,
      about,
      image: primaryImage,
      images: [...secondaryImage],
      highlights,
      range,
      new: isNew,
      soldout,
      category,
      subcategory,
      collections,
    })
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-2 sm:px-6">
      <Card className="w-full max-w-6xl max-h-[95vh] flex flex-col overflow-hidden rounded-2xl">

        {/* HEADER */}
        <CardHeader className="sticky top-0 z-10 bg-background border-b space-y-2">
          <CardTitle className="text-lg sm:text-xl">
            Edit Product
          </CardTitle>

          <div className="rounded-md border p-2 text-xs bg-muted/40 space-y-1">
            <div className="flex justify-between gap-2">
              <span className="text-muted-foreground">Product ID</span>
              <span className="font-mono truncate max-w-40 sm:max-w-none">
                {product._id}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Created</span>
              <span>{new Date(product.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        </CardHeader>

        {/* SCROLLABLE CONTENT */}
        <CardContent className="flex-1 overflow-y-auto px-3 sm:px-6 py-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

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
                    value={price}
                    onChange={e => setPrice(+e.target.value)}
                  />
                </div>
                <div>
                  <Label>Original Price</Label>
                  <Input
                    type="number"
                    value={originalPrice}
                    onChange={e => setOriginalPrice(+e.target.value)}
                    placeholder="e.g., 1999"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                    <Label>Stock</Label>
                    <Input
                      type="number"
                      value={stock}
                      onChange={e => setStock(+e.target.value)}
                    />
                </div>
                <div>
                  <Label>Price Range</Label>
                  <Select
                    value={range}
                    onValueChange={v =>
                      setRange(v as Product["range"])
                    }
                  >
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

              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">
                  Variants
                </Label>

                <div className="space-y-2">
                  {variant.map((v, index) => (
                    <div
                      key={index}
                      className="flex flex-col sm:flex-row gap-2 items-start sm:items-center"
                    >
                      {/* COLOR SELECT (FIXED VALUES) */}
                      <Select
                        value={v.color}
                        onValueChange={(value) => {
                          const next = [...variant]
                          next[index] = {
                            ...next[index],
                            color: value as "silver" | "gold" | "rose gold" | "ruby" | "emrald" | "sapphire",
                          }
                          setVariant(next)
                        }}
                      >
                        <SelectTrigger className="w-full sm:w-40">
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

                      {/* PRODUCT ID INPUT */}
                      <Input
                        className="flex-1"
                        value={v.productId}
                        onChange={(e) => {
                          const next = [...variant]
                          next[index] = {
                            ...next[index],
                            productId: e.target.value,
                          }
                          setVariant(next)
                        }}
                        placeholder="Product ID"
                      />

                      {/* REMOVE */}
                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        onClick={() =>
                          setVariant(variant.filter((_, i) => i !== index))
                        }
                      >
                        ✕
                      </Button>
                    </div>
                  ))}
                </div>

                {/* ADD VARIANT */}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setVariant([
                      ...variant,
                      { productId: "", color: "silver" },
                    ])
                  }
                >
                  + Add Variant
                </Button>
              </div>

              {/* IMAGES */}
              <ImageUpload
                label="Primary Image"
                values={primaryImage ? [primaryImage] : []}
                single
                onChange={(imgs: any) => setPrimaryImage(imgs ? imgs[0] : "")}
              />
              <ImageUpload
                label="Secondary Images"
                values={secondaryImage}
                onChange={setSecondaryImage}
              />

            </div>

            {/* RIGHT */}
            <div className="space-y-4">
              <div>
                <Label>Description</Label>
                <Textarea
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                />
              </div>

              <div>
                <Label>About</Label>
                <Textarea
                  value={about}
                  onChange={e => setAbout(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">
                  Highlights
                </Label>

                {highlights.map((h, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={h}
                      onChange={(e) => {
                        const next = [...highlights]
                        next[index] = e.target.value
                        setHighlights(next)
                      }}
                      placeholder={`Highlight ${index + 1}`}
                    />

                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      onClick={() =>
                        setHighlights(highlights.filter((_, i) => i !== index))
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
                  onClick={() => setHighlights([...highlights, ""])}
                >
                  + Add Highlight
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <Input
                  placeholder="Category"
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                />
                <Input
                  placeholder="Subcategory"
                  value={subcategory}
                  onChange={e => setSubcategory(e.target.value)}
                />
                <Input
                  placeholder="Collection"
                  value={collections}
                  onChange={e => setCollections(e.target.value)}
                />
              </div>

              <BadgeSelector selected={badges} onChange={setBadges} />

              <div className="flex justify-between items-center pt-4">
                <Label>New Product (Legacy)</Label>
                <Switch checked={isNew} onCheckedChange={setIsNew} />
              </div>

              <div className="flex justify-between items-center">
                <Label>Sold Out</Label>
                <Switch checked={soldout} onCheckedChange={setSoldout} />
              </div>
            </div>

          </div>
        </CardContent>

        {/* FOOTER */}
        <CardFooter className="sticky bottom-0 bg-background border-t px-3 sm:px-6 py-3 flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            Save Changes
          </Button>
        </CardFooter>

      </Card>
    </div >
  )
}
