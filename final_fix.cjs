const fs = require('fs');
const path = require('path');

function cleanup(dir) {
    const files = fs.readdirSync(dir);
    for (const f of files) {
        const fullPath = path.join(dir, f);
        if (fs.statSync(fullPath).isDirectory()) {
            cleanup(fullPath);
        } else if (fullPath.endsWith('.jsx')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            let original = content;

            // Fix the escaped single quote error (Unicode escape error in Vite)
            content = content.replace(/\\'/g, "'");

            // Look for buttons
            const buttonRanges = [];
            const buttonRegex = /<button/g;
            let match;
            while ((match = buttonRegex.exec(content)) !== null) {
                let start = match.index;
                let end = content.indexOf('>', start);
                if (end !== -1) {
                    buttonRanges.push({ start, end: end + 1 });
                }
            }

            // Process ranges in reverse to not mess up indices
            for (let i = buttonRanges.length - 1; i >= 0; i--) {
                const { start, end } = buttonRanges[i];
                const tag = content.substring(start, end);
                
                // Count onClick handlers
                const handlers = tag.match(/onClick=\{[^}]*\}/gs) || [];
                if (handlers.length > 1) {
                    // We have duplicates. Find the "coming soon" one.
                    const comingSoonIndex = handlers.findIndex(h => h.includes('window.alert("This feature is coming soon!")'));
                    if (comingSoonIndex !== -1) {
                        // Remove ONLY that handler from the tag string
                        const handlerToRemove = handlers[comingSoonIndex];
                        const newTag = tag.replace(handlerToRemove, '');
                        content = content.substring(0, start) + newTag + content.substring(end);
                    }
                }
            }

            if (content !== original) {
                fs.writeFileSync(fullPath, content);
                console.log("Cleaned:", fullPath);
            }
        }
    }
}

cleanup('d:/shyerianscoder/backend/lms-demo/my-project/src/pages');
cleanup('d:/shyerianscoder/backend/lms-demo/my-project/src/components');
