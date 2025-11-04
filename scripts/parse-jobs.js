const fs = require('fs');
const path = require('path');

function parseMarkdownTable(content, category) {
  const jobs = [];
  const lines = content.split('\n');
  let inTable = false;
  let currentCategory = '';

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    // Detect category headers
    if (line.startsWith('### ')) {
      currentCategory = line.replace('### ', '').trim();
      inTable = false;
      continue;
    }

    // Detect table start
    if (line.startsWith('| Company |') || line.startsWith('|---|')) {
      inTable = true;
      continue;
    }

    // Detect table end
    if (line.startsWith('<!-- TABLE') && line.includes('_END -->')) {
      inTable = false;
      continue;
    }

    // Parse table rows
    if (inTable && line.startsWith('|') && !line.startsWith('|---|')) {
      const cells = line.split('|').map(cell => cell.trim()).filter(cell => cell);

      if (cells.length >= 4) {
        // Extract company name from HTML
        const companyMatch = cells[0].match(/<strong>(.*?)<\/strong>/);
        const company = companyMatch ? companyMatch[1] : cells[0];

        // Extract company URL
        const urlMatch = cells[0].match(/href="(.*?)"/);
        const companyUrl = urlMatch ? urlMatch[1] : '';

        // Extract position
        const position = cells[1].replace(/<[^>]*>/g, '').trim();

        // Extract location
        const location = cells[2].replace(/<[^>]*>/g, '').trim();

        // Extract salary (if exists)
        let salary = '';
        let posting = '';
        let age = '';

        if (cells.length === 6) {
          // Has salary column
          salary = cells[3].replace(/<[^>]*>/g, '').trim();
          posting = cells[4];
          age = cells[5].replace(/<[^>]*>/g, '').trim();
        } else if (cells.length === 5) {
          // No salary column
          posting = cells[3];
          age = cells[4].replace(/<[^>]*>/g, '').trim();
        }

        // Extract apply URL
        const applyMatch = posting.match(/href="(.*?)"/);
        const applyUrl = applyMatch ? applyMatch[1] : '';

        jobs.push({
          company,
          companyUrl,
          position,
          location,
          salary,
          applyUrl,
          age,
          category: currentCategory,
          type: category
        });
      }
    }
  }

  return jobs;
}

function main() {
  const files = {
    'intern-usa': 'README.md',
    'newgrad-usa': 'NEW_GRAD_USA.md',
    'intern-intl': 'INTERN_INTL.md',
    'newgrad-intl': 'NEW_GRAD_INTL.md'
  };

  const allJobs = {};

  for (const [key, filename] of Object.entries(files)) {
    const filePath = path.join(__dirname, '..', filename);

    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf-8');
      const jobs = parseMarkdownTable(content, key);
      allJobs[key] = jobs;
      console.log(`Parsed ${jobs.length} jobs from ${filename}`);
    }
  }

  // Write to JSON file
  const outputPath = path.join(__dirname, '..', 'public', 'data', 'jobs.json');
  fs.writeFileSync(outputPath, JSON.stringify(allJobs, null, 2));
  console.log(`\nJobs data written to ${outputPath}`);
}

main();
