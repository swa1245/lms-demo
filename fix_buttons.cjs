const fs = require('fs');
const path = require('path');

function findButtons(dir) {
  const files = fs.readdirSync(dir);
  for (const f of files) {
    const fullPath = path.join(dir, f);
    if (fs.statSync(fullPath).isDirectory()) {
      findButtons(fullPath);
    } else if (fullPath.endsWith('.jsx')) {
      const content = fs.readFileSync(fullPath, 'utf8');
      let modified = false;
      const lines = content.split('\n');
      const newLines = lines.map(line => {
        if (line.includes('<button') && !line.includes('onClick') && !line.includes('type="submit"')) {
          modified = true;
          return line.replace('<button', '<button onClick={() => window.alert(\\\'This feature is coming soon!\\\')}');
        }
        return line;
      });
      if (modified) {
        fs.writeFileSync(fullPath, newLines.join('\n'));
        console.log('Fixed', fullPath);
      }
    }
  }
}

findButtons('d:/shyerianscoder/backend/lms-demo/my-project/src/pages');
