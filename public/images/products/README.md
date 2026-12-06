# Product photos

Drop product photos here (JPG, PNG or WebP, ideally square or 4:5 with a clean
white/light background), then point a product at its file in `src/data/products.ts`:

```ts
{ slug: "iphone-16-pro", image: "/images/products/iphone-16-pro.jpg", ... }
```

Products without an `image` fall back to the built-in placeholder render.
Only use photos the store owns or is licensed to use.
