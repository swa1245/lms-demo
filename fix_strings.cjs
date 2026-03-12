const fs = require('fs');
const path = require('path');

function fix(dir) {
  const files = fs.readdirSync(dir);
  for (const f of files) {
    const fullPath = path.join(dir, f);
    if (fs.statSync(fullPath).isDirectory()) {
      fix(fullPath);
    } else if (fullPath.endsWith('.jsx')) {
      const content = fs.readFileSync(fullPath, 'utf8');
      if (content.includes('window.alert(\\\'This feature is coming soon!\\\')')) {
        const newContent = content.replaceAll('window.alert(\\\'This feature is coming soon!\\\')', 'window.alert("This feature is coming soon!")');
        fs.writeFileSync(fullPath, newContent);
        console.log("Fixed", fullPath);
      }
    }
  }
}

fix('d:/shyerianscoder/backend/lms-demo/my-project/src/pages');
