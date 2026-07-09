# CatHati 🐱

# Lightweight Web App Specification (No Database)

## Overview

CatHati is a simple, cute, and responsive web application for splitting
bills among friends.

This application is **100% client-side**.

There is **no database**, **no login**, **no backend**, and **no cloud
storage**.

The app only calculates who owes whom during the current session.

Users can print or save the final summary using their browser.

------------------------------------------------------------------------

# Goal

Create the easiest way to split bills during trips, dinners, outings, or
group activities.

------------------------------------------------------------------------

# Core Features

## Create a Session

Input:

-   Session name
-   Optional event name

Examples

-   Pizza Night
-   Beach Trip
-   Birthday Party

------------------------------------------------------------------------

## Add Friends

Users can add any number of friends.

Each friend only needs:

-   Name
-   Optional emoji/avatar color

------------------------------------------------------------------------

## Add Expense

Fields

-   Expense title
-   Amount
-   Who paid
-   Participants included
-   Notes (optional)

Multiple expenses can be added.

------------------------------------------------------------------------

## Automatic Calculation

The app should instantly calculate:

-   Total expenses
-   Total paid per person
-   Fair share per person
-   Balance
-   Who owes whom
-   Simplified payments (minimum number of transfers)

Example:

Alice paid ₱900

Bob paid ₱300

Carl paid ₱0

Total = ₱1,200

Each should pay ₱400

Result

-   Bob pays Alice ₱100
-   Carl pays Alice ₱400

------------------------------------------------------------------------

## Summary Screen

Display:

-   Total spent
-   Individual contributions
-   Individual balances
-   Final settlement list

Example

✓ John → Maria ₱250

✓ Alex → John ₱180

------------------------------------------------------------------------

## Print

Provide a clean printable summary.

Include:

-   Session name
-   Date
-   Members
-   Expenses
-   Settlement summary

Use the browser Print dialog.

------------------------------------------------------------------------

## Export

Allow users to:

-   Print
-   Save as PDF using the browser

No server export required.

------------------------------------------------------------------------

# Design

Theme

Cute

Minimal

Modern

Soft colors

Glassmorphism

Rounded corners

Smooth animations

------------------------------------------------------------------------

# Mascot

## Hati 🐱

White tabby cat.

Appears on:

-   Welcome screen
-   Empty state
-   Successful calculation
-   Print screen

Messages

"No bills yet!"

"Let's split fairly!"

"Purrfect! Everyone is settled!"

------------------------------------------------------------------------

# Tech Stack

-   React
-   TypeScript
-   Vite
-   Tailwind CSS
-   Framer Motion

No backend.

No database.

No authentication.

No API.

Everything runs in the browser.

------------------------------------------------------------------------

# UX

-   Mobile-first
-   Responsive
-   Fast
-   Keyboard accessible
-   Simple one-page workflow

------------------------------------------------------------------------

# Performance

-   Instant calculations
-   No page reloads
-   Lightweight bundle
-   Smooth animations

------------------------------------------------------------------------

# Deliverables

-   Responsive web app
-   Add/remove friends
-   Add/remove expenses
-   Live bill calculation
-   Debt simplification
-   Printable summary
-   Light and dark mode
-   Cute Hati mascot
-   Clean, maintainable code
