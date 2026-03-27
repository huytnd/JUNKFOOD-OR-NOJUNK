# Junk or No

Junk or No is a beginner-friendly Next.js app built with JavaScript and Tailwind CSS. Users type a food item and the app tells them whether it is junk food or not.

![alt text](image.png)

## Features

- Simple input field for food names
- Quick sample buttons for testing
- Friendly explanations for each result
- Easy-to-edit food logic in one file

## Getting Started

1. Install dependencies:

   ```bash
   corepack pnpm install
   ```

2. Start the development server:

   ```bash
   corepack pnpm dev
   ```

3. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

- `app/page.js`: main user interface
- `app/globals.css`: Tailwind styles
- `lib/foodClassifier.js`: junk food checking logic

## Notes

This project is designed to be easy to read and edit for beginners. The food checker uses a small list of sample foods and some simple keyword matching.
