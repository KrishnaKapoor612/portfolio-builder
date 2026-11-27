# Deploying Your Generated Portfolio to AWS S3 Static Website Hosting

This guide shows you how to host your generated portfolio website on **Amazon Web Services (AWS)** using an **Amazon S3 Bucket** for 100% serverless, zero-maintenance, and ultra-low cost static hosting.

---

## 3-Step AWS S3 Deployment:

### Step 1: Create an AWS S3 Bucket
1. Open the [AWS S3 Management Console](https://console.aws.amazon.com/s3).
2. Click **Create bucket**.
3. Choose a unique bucket name (e.g. `my-live-portfolio-website`).
4. Select your AWS Region (e.g., `ap-south-1` for Asia Pacific Mumbai or `us-east-1`).
5. Under **Block Public Access settings for this bucket**:
   - **Uncheck** `Block all public access`.
   - Check the acknowledgement box stating you understand the files will be publicly accessible.
6. Click **Create bucket**.

---

### Step 2: Enable Static Website Hosting
1. Click on your newly created bucket.
2. Go to the **Properties** tab.
3. Scroll down to **Static website hosting** and click **Edit**.
4. Select **Enable**.
5. Set:
   - **Index document**: `index.html`
   - **Error document**: `index.html`
6. Click **Save changes**.
7. Note down your **Bucket website endpoint** (e.g., `http://my-live-portfolio-website.s3-website.ap-south-1.amazonaws.com`).

---

### Step 3: Set Public Read Bucket Policy & Upload Files
1. Go to the **Permissions** tab of the bucket.
2. Scroll to **Bucket policy** and click **Edit**.
3. Paste the following JSON policy (replace `YOUR_BUCKET_NAME` with your actual bucket name):

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::YOUR_BUCKET_NAME/*"
    }
  ]
}
```
4. Click **Save changes**.
5. Go to the **Objects** tab and click **Upload**.
6. Upload all files from your downloaded portfolio ZIP (`index.html`, `css/`, `assets/`).

Your live portfolio is now accessible globally via your S3 website URL!
