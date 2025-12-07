#!/bin/bash

# Quick Deployment Script
# This script helps you push your code to GitHub for Vercel deployment

echo "🚀 Dark Portfolio - Deployment Setup"
echo ""
echo "Step 1: Create a GitHub repository"
echo "  1. Go to: https://github.com/new"
echo "  2. Name it: dark-portfolio (or your preferred name)"
echo "  3. Don't check any boxes (no README, .gitignore, license)"
echo "  4. Click 'Create repository'"
echo ""
echo "Step 2: Copy your repository URL"
echo "  It will look like: https://github.com/YOUR_USERNAME/dark-portfolio.git"
echo ""
read -p "Enter your GitHub repository URL: " REPO_URL

if [ -z "$REPO_URL" ]; then
    echo "❌ No URL provided. Exiting."
    exit 1
fi

echo ""
echo "📤 Pushing code to GitHub..."

# Add remote
git remote add origin "$REPO_URL" 2>/dev/null || git remote set-url origin "$REPO_URL"

# Push to GitHub
git branch -M main
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Successfully pushed to GitHub!"
    echo ""
    echo "Step 3: Deploy on Vercel"
    echo "  1. Go to: https://vercel.com"
    echo "  2. Sign in with GitHub"
    echo "  3. Click 'Add New...' → 'Project'"
    echo "  4. Select your repository"
    echo "  5. Click 'Deploy'"
    echo ""
    echo "🎉 Your site will be live in 1-2 minutes!"
else
    echo ""
    echo "❌ Failed to push. Please check:"
    echo "  - Your GitHub repository URL is correct"
    echo "  - You have push access to the repository"
    echo "  - You're authenticated with GitHub (git config --global user.name/email)"
fi

