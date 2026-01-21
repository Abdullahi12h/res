# Implementation Plan - Jaa Pizzeria

## 1. Backend Prep
- [ ] Update `User` model to include `staffPin`.
- [ ] Update `MenuItem` model for sizes and toppings.
- [ ] Update `Order` model to store customizations (size, toppings).
- [ ] Add `staffLogin` controller and route.
- [ ] Update seeder with Jaa Pizzeria sample data (Butter Chicken Pizza, etc).

## 2. Frontend Design & Base
- [ ] Setup `index.css` with dark theme variables.
- [ ] Create `CartSidebar` component.
- [ ] Implement `GridMenu` and `MenuItemCard`.
- [ ] Build `CustomizationModal` for pizzas.

## 3. Order & Checkout Flow
- [ ] Implement 3-step Checkout:
  1. Cart Review
  2. Delivery Details
  3. Payment / Confirmation
- [ ] Add real-time price calculation logic.

## 4. Staff & Management Portal
- [ ] Create `StaffLogin` page (6-digit PIN).
- [ ] Build `StaffDashboard` for order management.
- [ ] Implement "Resto-365" registration for branch managers.

## 5. Final Polish
- [ ] SEO optimization.
- [ ] Performance check.
- [ ] Responsive UI verification.
