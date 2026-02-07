# Where2Eat - Hosting Guide

## 🚀 How to Host Your Random Restaurant Generator

This guide provides multiple options for hosting your Where2Eat web application, from simple static hosting to more advanced solutions.

## 📋 Prerequisites

Before hosting, you'll need:

1. **Google Maps API Key** with the following APIs enabled:
   - Places API
   - Geocoding API
   - Maps JavaScript API

2. **Your web app files**:
   - `index.html`
   - `app.js`
   - `style.css`

## 🌐 Hosting Options

### Option 1: GitHub Pages (Free & Easy)

**Best for**: Beginners, free hosting, automatic deployments

**Steps**:
1. Create a GitHub repository
2. Upload your files (`index.html`, `app.js`, `style.css`)
3. Go to repository Settings → Pages
4. Select "Deploy from a branch" → "main"
5. Your site will be available at `https://yourusername.github.io/repository-name`

**Pros**: Free, easy setup, automatic SSL
**Cons**: Public repository required for free tier

### Option 2: Netlify (Free Tier Available)

**Best for**: Static sites with easy deployment and custom domains

**Steps**:
1. Go to [netlify.com](https://netlify.com)
2. Sign up for a free account
3. Drag and drop your project folder into Netlify
4. Your site will be deployed automatically with a random URL
5. (Optional) Configure custom domain in Site Settings

**Pros**: Free tier, custom domains, easy deployment, automatic SSL
**Cons**: Limited build minutes on free tier

### Option 3: Vercel (Free Tier Available)

**Best for**: Modern deployment with excellent performance

**Steps**:
1. Go to [vercel.com](https://vercel.com)
2. Sign up and connect your GitHub account
3. Import your repository
4. Deploy automatically
5. Get a `.vercel.app` domain or configure custom domain

**Pros**: Excellent performance, free tier, automatic deployments
**Cons**: More complex for beginners

### Option 4: Firebase Hosting (Free Tier Available)

**Best for**: Integration with other Google services

**Steps**:
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Run `firebase login`
3. In your project folder: `firebase init hosting`
4. Configure `public` directory to point to your files
5. Run `firebase deploy`

**Pros**: Google integration, good performance, free tier
**Cons**: Requires CLI setup

### Option 5: Traditional Web Hosting

**Best for**: Custom domains, more control

**Steps**:
1. Purchase hosting from providers like:
   - Bluehost
   - HostGator
   - SiteGround
   - Namecheap
2. Upload files via FTP/cPanel file manager
3. Configure domain if needed

**Pros**: Full control, often includes email
**Cons**: Costs money, more complex setup

## 🔧 Configuration After Hosting

### 1. API Key Security
- **Important**: Never commit your API key to public repositories
- Use environment variables or configure API key restrictions in Google Cloud Console
- Restrict your API key to your domain(s) only

### 2. Domain Restrictions (Recommended)
In Google Cloud Console:
1. Go to Credentials → Your API Key
2. Under "Application restrictions", select "HTTP referrers"
3. Add your domain(s):
   - `https://yourdomain.com/*`
   - `https://www.yourdomain.com/*`

### 3. API Quotas
- Monitor your API usage in Google Cloud Console
- Set up billing alerts if needed
- Consider implementing request caching for production use

## 🛠️ Production Enhancements (Optional)

### Environment Variables
For more secure deployments, consider:
- Using build-time environment variables for API keys
- Implementing server-side proxy for API calls
- Adding rate limiting to prevent API abuse

### Performance Optimizations
- Enable gzip compression on your hosting provider
- Use a CDN for faster global access
- Implement service workers for offline functionality

### Analytics
- Add Google Analytics or similar tracking
- Monitor user behavior and popular cities
- Track API usage patterns

## 🔒 Security Best Practices

1. **API Key Protection**:
   - Use domain restrictions
   - Monitor usage regularly
   - Regenerate keys if compromised

2. **HTTPS Only**:
   - Ensure your site uses HTTPS (most modern hosts provide this automatically)
   - Update any hardcoded HTTP links to HTTPS

3. **Regular Updates**:
   - Keep dependencies updated
   - Monitor for security advisories

## 🐛 Troubleshooting

### Common Issues:

**"API key not found" error**:
- Ensure API key is saved in the browser
- Check browser developer console for errors

**"Places search failed" error**:
- Verify Places API is enabled in Google Cloud Console
- Check API key restrictions
- Ensure billing is enabled if you exceed free tier

**CORS errors**:
- This app uses client-side API calls, which should work with proper API key configuration
- If you encounter CORS issues, consider implementing a server-side proxy

**No restaurants found**:
- Try different cities or lower rating thresholds
- Some smaller cities may have limited restaurant data

## 📱 Mobile Optimization

The app is responsive and mobile-friendly. No additional configuration needed for mobile devices.

## 💰 Cost Considerations

- **Google Maps API**: Free tier includes significant usage
- **Hosting**: Most static hosting is free or very cheap
- **Domain**: Optional, typically $10-15/year
- **SSL Certificate**: Usually included with modern hosting

## 📞 Support

If you encounter issues:
1. Check browser developer console for errors
2. Verify API key configuration in Google Cloud Console
3. Test with different cities and rating thresholds
4. Ensure all APIs are enabled and billing is configured if needed

Happy hosting! 🍽️