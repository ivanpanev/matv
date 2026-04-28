/**
 * Fix gmoto.bg product prices - convert from cents to euros
 *
 * The imported products were stored with prices in cents (870 = €8.70)
 * but should be in euros (8.70) to match existing products.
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
  console.error('Usage: node fix-gmoto-prices.js --email admin@example.com --password your_password');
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

// Load imported product IDs from import results
async function getImportedProductIds() {
  const resultsPath = path.join(__dirname, '../import-results-simple.json');
  const results = JSON.parse(await fs.readFile(resultsPath, 'utf-8'));
  return results.success.map(p => p.medusaId);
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

// Update product variant prices
async function updateProductPrices(productId, variants, token) {
  for (const variant of variants) {
    // Convert prices from cents to euros (divide by 100)
    const updatedPrices = variant.prices.map(price => ({
      id: price.id,
      amount: price.amount / 100 // Convert from cents to euros
    }));

    const response = await fetch(`${MEDUSA_BACKEND_URL}/admin/products/${productId}/variants/${variant.id}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        prices: updatedPrices
      })
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Failed to update variant ${variant.id}: ${error}`);
    }
  }
}

async function main() {
  console.log('='.repeat(70));
  console.log('FIX GMOTO.BG PRODUCT PRICES');
  console.log('='.repeat(70));
  console.log(`Backend: ${MEDUSA_BACKEND_URL}\n`);

  try {
    // Authenticate
    console.log('Authenticating...');
    const token = await authenticate();
    console.log('✓ Authenticated\n');

    // Load imported product IDs
    console.log('Loading imported product IDs...');
    const productIds = await getImportedProductIds();
    console.log(`✓ Found ${productIds.length} imported products\n`);

    if (productIds.length === 0) {
      console.log('No products found to fix.');
      return;
    }

    // Fix each product
    let fixed = 0;
    let failed = 0;
    let skipped = 0;

    for (let i = 0; i < productIds.length; i++) {
      const productId = productIds[i];

      try {
        const product = await getProduct(productId, token);
        console.log(`[${i + 1}/${productIds.length}] ${product.title}`);

        // Show current prices
        const currentPrices = product.variants[0]?.prices || [];
        const eurPrice = currentPrices.find(p => p.currency_code === 'eur');

        if (!eurPrice) {
          console.log(`  ⊘ No EUR price found, skipping\n`);
          skipped++;
          continue;
        }

        const oldAmount = eurPrice.amount;

        // Check if price needs fixing (if it's > 100, it's likely in cents)
        if (oldAmount < 100) {
          console.log(`  ⊘ Price already correct (€${oldAmount.toFixed(2)}), skipping\n`);
          skipped++;
          continue;
        }

        const newAmount = oldAmount / 100;
        console.log(`  Old: €${oldAmount.toFixed(2)} → New: €${newAmount.toFixed(2)}`);

        await updateProductPrices(product.id, product.variants, token);
        console.log(`  ✓ Fixed\n`);
        fixed++;

        // Rate limiting
        if (i < productIds.length - 1) {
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
    console.log(`Total: ${productIds.length}`);
    console.log(`✓ Fixed: ${fixed}`);
    console.log(`⊘ Skipped: ${skipped}`);
    console.log(`✗ Failed: ${failed}`);

  } catch (error) {
    console.error('\n✗ Fatal error:', error.message);
    process.exit(1);
  }
}

main();
