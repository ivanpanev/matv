/**
 * Fix gmoto.bg product prices - add EUR prices
 *
 * The imported products only have BGN prices but should have EUR prices.
 * This script adds EUR prices based on the import data.
 */

const fs = require('fs/promises');
const path = require('path');

const MEDUSA_BACKEND_URL = process.env.MEDUSA_BACKEND_URL || 'http://127.0.0.1:9000';

// Parse command line arguments
const args = process.argv.slice(2);
let adminEmail = process.env.MEDUSA_ADMIN_EMAIL;
let adminPassword = process.env.MEDUSA_ADMIN_PASSWORD;

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--email' && args[i + 1]) {
    adminEmail = args[i + 1];
    i++;
  } else if (args[i] === '--password' && args[i + 1]) {
    adminPassword = args[i + 1];
    i++;
  }
}

if (!adminEmail || !adminPassword) {
  console.error('Error: Admin email and password required');
  console.error('Usage: node fix-gmoto-prices-eur.js --email admin@example.com --password your_password');
  process.exit(1);
}

// Authenticate
async function authenticate() {
  const response = await fetch(`${MEDUSA_BACKEND_URL}/auth/user/emailpass`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: adminEmail, password: adminPassword })
  });

  if (!response.ok) {
    throw new Error(`Authentication failed: ${response.status}`);
  }

  const data = await response.json();
  return data.token;
}

// Load import results with original prices
async function getImportData() {
  const resultsPath = path.join(__dirname, '../import-results-simple.json');
  const results = JSON.parse(await fs.readFile(resultsPath, 'utf-8'));
  return results.success;
}

// Get product by ID
async function getProduct(productId, token) {
  const response = await fetch(`${MEDUSA_BACKEND_URL}/admin/products/${productId}`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch product: ${response.status}`);
  }

  const data = await response.json();
  return data.product;
}

// Add EUR price to variant
async function addEurPrice(productId, variant, eurAmount, token) {
  // Remove BGN prices and add/update EUR price
  const response = await fetch(`${MEDUSA_BACKEND_URL}/admin/products/${productId}/variants/${variant.id}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({
      prices: [
        {
          amount: eurAmount,
          currency_code: 'eur'
        }
      ]
    })
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to update variant ${variant.id}: ${error}`);
  }

  return await response.json();
}

async function main() {
  console.log('='.repeat(70));
  console.log('ADD EUR PRICES TO GMOTO.BG PRODUCTS');
  console.log('='.repeat(70));
  console.log(`Backend: ${MEDUSA_BACKEND_URL}\n`);

  try {
    // Authenticate
    console.log('Authenticating...');
    const token = await authenticate();
    console.log('✓ Authenticated\n');

    // Load import data with original prices
    console.log('Loading import data...');
    const importedProducts = await getImportData();
    console.log(`✓ Found ${importedProducts.length} imported products\n`);

    // Fix each product
    let fixed = 0;
    let failed = 0;
    let skipped = 0;

    for (let i = 0; i < importedProducts.length; i++) {
      const importData = importedProducts[i];

      try {
        const product = await getProduct(importData.medusaId, token);
        console.log(`[${i + 1}/${importedProducts.length}] ${product.title}`);

        // Calculate correct EUR price from original gmoto price
        const gmotoPriceEur = importData.pricePerUnit;
        if (!gmotoPriceEur || gmotoPriceEur === 0) {
          console.log(`  ⊘ No price data, skipping\n`);
          skipped++;
          continue;
        }

        const priceWithMarkup = gmotoPriceEur * 1.30;
        const finalPriceEur = Math.floor(priceWithMarkup * 10) / 10; // Round down to .X0

        // Check current prices
        const variant = product.variants[0];
        const currentEurPrice = variant.prices?.find(p => p.currency_code === 'eur');

        if (currentEurPrice && Math.abs(currentEurPrice.amount - finalPriceEur) < 0.01) {
          console.log(`  ✓ EUR price already correct (€${currentEurPrice.amount.toFixed(2)}), skipping\n`);
          skipped++;
          continue;
        }

        console.log(`  Setting EUR price: €${finalPriceEur.toFixed(2)} (from gmoto €${gmotoPriceEur.toFixed(2)} + 30%)`);

        await addEurPrice(product.id, variant, finalPriceEur, token);
        console.log(`  ✓ Fixed\n`);
        fixed++;

        // Rate limiting
        if (i < importedProducts.length - 1) {
          await new Promise(resolve => setTimeout(resolve, 300));
        }
      } catch (error) {
        console.error(`  ✗ Error: ${error.message}\n`);
        failed++;
      }
    }

    console.log('='.repeat(70));
    console.log('SUMMARY');
    console.log('='.repeat(70));
    console.log(`Total: ${importedProducts.length}`);
    console.log(`✓ Fixed: ${fixed}`);
    console.log(`⊘ Skipped: ${skipped}`);
    console.log(`✗ Failed: ${failed}`);

  } catch (error) {
    console.error('\n✗ Fatal error:', error.message);
    process.exit(1);
  }
}

main();
