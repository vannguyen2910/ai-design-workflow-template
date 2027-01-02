# Screens

The built flow: Cart → Check out → (Delivery type) → Payment → Order placed.

| Screen | File | Template | What the person does |
|---|---|---|---|
| Your cart | `cart.html` | summary | Sees items and subtotal, goes to Check out |
| Check out | `checkout.html` | summary | Checks total, delivery and payment method |
| Delivery type | `delivery.html` | form | Chooses pick up or delivery, date and time |
| Payment | `payment.html` | form | Chooses how to pay and places the order |
| Order placed | `placed.html` | summary | Sees the order; a pick up code if picking up |

## Open

These files do not work when opened or previewed directly: the page stays blank.
Run the server in the `Prototype` folder:

```bash
python3 -m http.server 4341
```

Then start at http://localhost:4341/e2e-high-level-flow/urban-farm/screens/cart.html?demo (`?demo` fills the cart with a sample order; a new buyer's cart is empty)

## Expected behaviour

- With an empty cart, Check out, Delivery type and Payment send you back to Cart.
- Order placed shows "No recent order" until an order is placed in the same browser tab.

## Not built

Other screens (home, product, search, account, order history) are only in the older
bundled prototype in `archive/`. See `docs/KNOWN-GAPS.md`.
