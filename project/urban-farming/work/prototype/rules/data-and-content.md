# Data and content
Applies when: you write text or show money, delivery, date or payment.  
Why: values typed per screen drifted apart (three different dates in the old prototype).

## Do
- Take money, delivery, date and payment from the prototype's `data/data.js`.
  Good: `euro(total(order))`
  Bad: `'€28,90'`
- Keep session state under the prototype's own `NS` prefix (`load`, `put`, `reset`); never read another prototype's keys.
- Show prices with `euro()` (€3,90) and dates with `when()` (20 July 2026, 09:00).
- Write interface text in English; buttons start with a verb.
- Use the test card 4242 4242 4242 4242.

## Don't
- Don't type a price or date into a screen.
- Don't ask for or store real personal or payment data.

## Check
- Change a value in the prototype's `data/data.js`: every screen follows.
