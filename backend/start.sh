#!/bin/sh
set -e
export NODE_ENV=production
echo "Prisma DB push..."
npx prisma db push
echo "Starting backend..."
node src/index.js
