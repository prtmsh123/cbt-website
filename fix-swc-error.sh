#!/bin/bash

echo "Fixing Next.js SWC Error..."
echo ""

echo "Step 1: Removing node_modules and package-lock.json..."
rm -rf node_modules
rm -f package-lock.json
rm -rf .next

echo ""
echo "Step 2: Clearing npm cache..."
npm cache clean --force

echo ""
echo "Step 3: Reinstalling dependencies..."
npm install

echo ""
echo "Step 4: Verifying installation..."
npm list next

echo ""
echo "========================================"
echo "Fix complete! Try running: npm run dev"
echo "========================================"
