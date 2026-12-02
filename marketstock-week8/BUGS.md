# BUGS.md - Week 8 debugging practical

Author: Agbor Edmond

The lecturer didnt give us `lab8-bugs`branch, so i built my own version of the
pratical: the sale, customer and report features of MarketStock were with three 
bugs of the kinds named in the week 8 notes,. Each bug was reproduced with a request in
request/lab8.http, checked with the VS Code debugger and fixed in its own commit.

## Bug 1 - low-stock list misses products exactly at their alert level

- Cause: isLow compared with < instead of <=, so a product exactly at its alert level (quantity 5, minQuantity 5) was left out.
- Fix: changed < to <= in src/services/productService.js.

## Bug 2 - a credit sale does not increase the customer's balance

- Cause: in addToBalance the two values were passed in the wrong order, .run(id, amount), so the SQL added the id to the balance of the row whose id equals the amount, and no row changed.
- Fix: changed it to .run(amount, id) in src/repositories/customerRepository.js

## Bug 3 - daily profit counts the selling price instead of selling minus buying price

- Cause: the profit column summed quantity * unit_price only, so profit was always equal to revenue.
- Fix: changed it to quantity * (unit_price - unit_cost) in src/repositories/reportRepository.js.