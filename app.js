const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Read version from package.json
const appVersion = require('./package.json').version;

app.get('/', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>OpenShift Demo App</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    
    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%);
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #f1f5f9;
      overflow-x: hidden;
    }
    
    .container {
      text-align: center;
      max-width: 600px;
      padding: 2rem;
      animation: fadeInUp 1s ease-out;
    }
    
    .logo {
      width: 120px;
      height: 120px;
      margin: 0 auto 2rem;
      filter: drop-shadow(0 10px 20px rgba(59, 130, 246, 0.3));
      animation: float 3s ease-in-out infinite;
    }
    
    h1 {
      font-size: clamp(2rem, 5vw, 3.5rem);
      font-weight: 700;
      background: linear-gradient(135deg, #3b82f6, #06b6d4);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin-bottom: 1rem;
      letter-spacing: -0.02em;
    }
    
    .subtitle {
      font-size: 1.2rem;
      opacity: 0.9;
      margin-bottom: 3rem;
      font-weight: 400;
    }
    
    .version-card {
      background: rgba(15, 23, 42, 0.8);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(59, 130, 246, 0.2);
      border-radius: 24px;
      padding: 2.5rem 3rem;
      box-shadow: 
        0 25px 50px -12px rgba(0, 0, 0, 0.5),
        0 0 0 1px rgba(255, 255, 255, 0.05);
      animation: slideIn 0.8s ease-out 0.3s both;
    }
    
    .version-label {
      font-size: 0.875rem;
      font-weight: 500;
      color: #94a3b8;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 0.5rem;
    }
    
    .version-number {
      font-size: clamp(3rem, 8vw, 6rem);
      font-weight: 700;
      background: linear-gradient(135deg, #10b981, #f59e0b);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      line-height: 1;
    }
    
    .deploy-info {
      margin-top: 2rem;
      font-size: 0.875rem;
      color: #64748b;
      opacity: 0;
      animation: fadeIn 1s ease-out 1s both;
    }
    
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
    
    @keyframes slideIn {
      from { opacity: 0; transform: translateY(40px) scale(0.95); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
    }
    
    @media (max-width: 640px) {
      .container { padding: 1.5rem; }
      .version-card { padding: 2rem 1.5rem; }
    }
  </style>
</head>
<body>
  <div class="container">
    <img src="https://logo.svgcdn.com/l/openshift.svg" alt="OpenShift Logo" class="logo">
    <h1>CI/CD Demo App</h1>
    <p class="subtitle">Deployed on OpenShift Pipelines with Tekton</p>
    
    <div class="version-card">
      <div class="version-label">Deployed Version</div>
      <div class="version-number">v${appVersion}</div>
      <div class="deploy-info">
        Built with Node.js • Live from demo-app namespace
      </div>
    </div>
  </div>
</body>
</html>
  `);
});

app.listen(port, () => {
  console.log(`🚀 OpenShift Demo App v${appVersion} running on port ${port}`);
});
