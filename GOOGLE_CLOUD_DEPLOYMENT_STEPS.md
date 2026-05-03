# Google Cloud Deployment Steps

## Project Information
- **Email**: promotion.enquiry09@gmail.com
- **Project ID**: crucial-limiter-495216-n9

## Step 1: Complete Authentication

A browser window should have opened automatically. If not, **copy and paste this URL** into your browser:

```
https://accounts.google.com/o/oauth2/auth?response_type=code&client_id=32555940559.apps.googleusercontent.com&redirect_uri=http%3A%2F%2Flocalhost%3A8085%2F&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fappengine.admin+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fsqlservice.login+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcompute+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faccounts.reauth&state=0HY8VCLso2Zh3ODUq63yPnuhLL0cDf&access_type=offline&code_challenge=OdZocFEC-fQ_iZoL8d1YKbXRrjiPX8Iu49Lq3KyZaas&code_challenge_method=S256
```

**Important**: Sign in with **promotion.enquiry09@gmail.com** and allow all permissions.

## Step 2: After Authentication

Once you've completed authentication in the browser, the terminal should show "You are now logged in as [promotion.enquiry09@gmail.com]"

## Step 3: Next Commands to Run

After successful authentication, run these commands in order:

```bash
# 1. Verify you're logged in with the correct account
gcloud auth list

# 2. Set the project (already done)
gcloud config set project crucial-limiter-495216-n9

# 3. Enable required APIs
gcloud services enable appengine.googleapis.com cloudbuild.googleapis.com

# 4. Create App Engine application (choose asia-south1 for India)
gcloud app create --region=asia-south1

# 5. Deploy the application
gcloud app deploy app.yaml --quiet

# 6. View your deployed application
gcloud app browse
```

## Troubleshooting

If you get permission errors:
1. Make sure you're logged in as **promotion.enquiry09@gmail.com**
2. Verify the account has Owner or Editor role in the project
3. Check that billing is enabled for the project

## What Happens During Deployment

1. Your code will be uploaded to Google Cloud
2. Dependencies will be installed
3. The application will be built
4. It will be deployed to App Engine
5. You'll receive a URL like: `https://crucial-limiter-495216-n9.appspot.com`

## After Deployment

Your application will be live at:
- **URL**: https://crucial-limiter-495216-n9.appspot.com
- **Console**: https://console.cloud.google.com/appengine?project=crucial-limiter-495216-n9

---

**Please complete Step 1 (authentication) and let me know when you see "You are now logged in" in the terminal.**