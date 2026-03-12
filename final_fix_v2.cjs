const fs = require('fs');
const path = require('path');

const targetAlert = 'onClick={() => window.alert("This feature is coming soon!")}';

function cleanup(dir) {
    const files = fs.readdirSync(dir);
    for (const f of files) {
        const fullPath = path.join(dir, f);
        if (fs.statSync(fullPath).isDirectory()) {
            cleanup(fullPath);
        } else if (fullPath.endsWith('.jsx')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            let original = content;

            // Fix Unicode error (double escape of single quote)
            content = content.replace(/\\'/g, "'");

            // Hard remove the specific duplicate string if another onClick exists in the button
            const buttonOpenTags = content.match(/<button[^>]*>/gs) || [];
            
            for (const tag of buttonOpenTags) {
                if (tag.includes(targetAlert)) {
                    // Check if there is ANOTHER onClick
                    // Split by onClick and count segments
                    const parts = tag.split('onClick={');
                    if (parts.length > 2) { // 0: before first, 1: after first, 2: after second...
                        // We have multiple onClicks. Remove the target alert one.
                        // Since tag.includes(targetAlert) is true, we can just replace it.
                        const newTag = tag.replace(targetAlert, '');
                        content = content.replace(tag, newTag);
                    }
                }
            }

            if (content !== original) {
                fs.writeFileSync(fullPath, content);
                console.log("Cleanup success:", fullPath);
            }
        }
    }
}

cleanup('d:/shyerianscoder/backend/lms-demo/my-project/src/pages');
cleanup('d:/shyerianscoder/backend/lms-demo/my-project/src/components');
