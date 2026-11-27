/**
 * Standalone Website Packager & AWS S3 ZIP Exporter
 * Bundles the generated portfolio into a complete deployable package matching the chosen template.
 */

const PORTFOLIO_EXPORTER = {
  async downloadZip(profile, templateId = 'cleanfolio') {
    if (typeof JSZip === 'undefined') {
      alert("ZIP library is initializing, please try again in a moment.");
      return;
    }

    const zip = new JSZip();
    const safeName = (profile.name || "portfolio").toLowerCase().replace(/[^a-z0-9]/g, '-');
    const tplName = (templateId || 'cleanfolio').toLowerCase();

    let styleCss = "";
    let templatesCss = "";
    let printCss = "";
    try {
      const res1 = await fetch("css/style.css");
      styleCss = await res1.text();
      const res2 = await fetch("css/templates.css");
      templatesCss = await res2.text();
      const res3 = await fetch("css/print.css");
      printCss = await res3.text();
    } catch (e) {
      console.warn("Could not fetch CSS via fetch", e);
    }

    let avatarSvg = "";
    try {
      const resSvg = await fetch("assets/icons/avatar-default.svg");
      avatarSvg = await resSvg.text();
    } catch (e) {
      console.warn("Could not fetch avatar SVG", e);
    }

    const standaloneHtml = this.buildStandaloneHtml(profile, tplName);

    const deployDoc = `# AWS S3 Deployment Guide for ${profile.name}'s Portfolio (${tplName.toUpperCase()})

## Deploy to AWS S3 Static Website Hosting:

1. **Create an S3 Bucket**:
   - Go to AWS S3 Console -> Create bucket.
   - Bucket name: \`portfolio-${safeName}-${tplName}\`
   - Uncheck "Block all public access" and acknowledge.

2. **Enable Static Website Hosting**:
   - In bucket Properties tab -> Static website hosting -> Enable.
   - Index document: \`index.html\`, Error document: \`index.html\`.

3. **Upload Files & Apply Public Read Policy**:
   - Upload all files from this ZIP to the bucket root.
   - In bucket Permissions tab -> Bucket Policy:
\`\`\`json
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
\`\`\`

Access your portfolio via your S3 Website Endpoint!
`;

    zip.file("index.html", standaloneHtml);
    zip.file("css/style.css", styleCss);
    zip.file("css/templates.css", templatesCss);
    zip.file("css/print.css", printCss);
    if (avatarSvg) zip.file("assets/icons/avatar-default.svg", avatarSvg);
    zip.file("deploy/aws-s3-deploy.md", deployDoc);
    zip.file("README.md", `# ${profile.name} - Portfolio Website (${tplName})\nGenerated via Resume-to-Portfolio Converter.\nReady for AWS S3 static hosting.`);

    const blob = await zip.generateAsync({ type: "blob" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${safeName}-${tplName}-portfolio-aws.zip`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(a.href);
  },

  buildStandaloneHtml(profile, templateId) {
    const renderedMarkup = typeof PORTFOLIO_TEMPLATES !== 'undefined'
      ? PORTFOLIO_TEMPLATES.render(templateId, profile)
      : '<p>Portfolio content</p>';

    return `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${profile.name} | Portfolio</title>
  
  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@700&family=JetBrains+Mono:wght@400;600;700&family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;700;800&display=swap" rel="stylesheet">

  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/templates.css">
  <link rel="stylesheet" href="css/print.css" media="print">
</head>
<body class="portfolio-active">
  ${renderedMarkup}
</body>
</html>`;
  }
};
