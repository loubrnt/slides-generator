// This is a Node.js script and requires 'puppeteer' to be installed.
// Run `npm install puppeteer` in your terminal first.

const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

async function generatePdfFromHtml(outputFileName = 'slide.pdf') {
    const browser = await puppeteer.launch({
        headless: true, // Use 'new' for the new headless mode if preferred
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();

    await page.setViewport({
        width: 1920,
        height: 1080,
        deviceScaleFactor: 1,
    });

    const filePath = path.resolve(__dirname, 'index.html');
    await page.goto(`file://${filePath}`, {
        waitUntil: 'networkidle0' // Wait for all network connections to be idle
    });

    // Créer le dossier slides s'il n'existe pas
    const slidesDir = path.join(__dirname, 'slides');
    if (!fs.existsSync(slidesDir)) {
        fs.mkdirSync(slidesDir, { recursive: true });
    }

    // Construire le chemin complet du fichier de sortie
    const outputPath = path.join(slidesDir, outputFileName);

    await page.pdf({
        path: outputPath, // Output file path in ./slides directory
        width: '1920px', // Set the width of the PDF page
        height: '1080px', // Set the height of the PDF page
        printBackground: true, // Crucial for including colors and images
        scale: 1 // Ensure the scale is 1 to avoid resizing issues
    });

    await browser.close();
}

// Get filename from command line arguments
const args = process.argv.slice(2);
const outputFileName = args.length > 0 ? args[0] : 'slide.pdf';

generatePdfFromHtml(outputFileName).catch(error => {
    console.error('An error occurred:', error);
});