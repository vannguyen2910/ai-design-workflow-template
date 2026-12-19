# Data and content
Applies when: you write text or show money, delivery, date or payment.  
Why: values typed per screen drifted apart (three different dates in the old prototype).

## Do
- Take money, delivery, date and payment from `data/order.js`.
  Good: `euro(total(order))`
  Bad: `'€28,90'`
- Show prices with `euro()` (€3,90) and dates with `when()` (20 July 2026, 09:00).
- Write interface text in English; buttons start with a verb.
- Use the test card 4242 4242 4242 4242.

## Don't
- Don't type a price or date into a screen.
- Don't ask for or store real personal or payment data.

## Check
- Change a value in `data/order.js`: every screen follows.
