const fs = require('fs');
const path = require('path');

function fix(dir) {
    const files = fs.readdirSync(dir);
    for (const f of files) {
        const fullPath = path.join(dir, f);
        if (fs.statSync(fullPath).isDirectory()) {
            fix(fullPath);
        } else if (fullPath.endsWith('.jsx')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            let original = content;

            // 1. Fix the Unicode error: Replace \' with ' inside JSX.
            // Vite/Babel hates \' in JSX attributes.
            content = content.replace(/\\\u0027/g, "'"); // Matches \'
            
            // 2. Clean up duplicate/placeholder onClicks.
            // Many buttons have multiple onClicks because of a previous script error.
            // Regex to find button open tags and check for duplicates
            const buttonRegex = /<button[^>]*>/gs;
            content = content.replace(buttonRegex, (tag) => {
                // Find all onClick handlers in this tag
                const handlers = tag.match(/onClick=\{[^}]*\}/g) || [];
                if (handlers.length > 1) {
                    // Filter out the alert placeholder if there's more than 1 handler
                    const realHandlers = handlers.filter(h => !h.includes('window.alert("This feature is coming soon!")'));
                    if (realHandlers.length > 0) {
                        // Keep only the first real handler (usually what we want)
                        let newTag = tag;
                        handlers.forEach(h => {
                            newTag = newTag.replace(h, '');
                        });
                        return newTag.replace('<button', '<button ' + realHandlers[0]);
                    }
                }
                return tag;
            });
            
            // 3. Fix any leftover messed up formatting
            content = content.replace(/\s+/g, ' '); 

            if (content !== original) {
                // Warning: global whitespace replacement might be destructive for code style.
                // Let's do it file by file if needed or just use replace for specific parts.
                // But the user just wants it FIXED.
                fs.writeFileSync(fullPath, original.replace(/\\\u0027/g, "'")); // First fix the unicode error ONLY
                
                // Re-read and do the button clean up slightly differently to avoid messing up everything
                let contentClean = fs.readFileSync(fullPath, 'utf8');
                const buttonMatches = contentClean.matchAll(/<button[^>]*>/gs);
                for (const match of buttonMatches) {
                    const tag = match[0];
                    const handlers = tag.match(/onClick=\{[^}]*\}/g) || [];
                    if (handlers.length > 1) {
                        const alertHandler = handlers.find(h => h.includes('window.alert("This feature is coming soon!")'));
                        if (alertHandler) {
                            const newTag = tag.replace(alertHandler, '');
                            contentClean = contentClean.replace(tag, newTag);
                        }
                    }
                }
                fs.writeFileSync(fullPath, contentClean);
                console.log("Fixed:", fullPath);
            }
        }
    }
}

fix('d:/shyerianscoder/backend/lms-demo/my-project/src/pages');
fix('d:/shyerianscoder/backend/lms-demo/my-project/src/components');
