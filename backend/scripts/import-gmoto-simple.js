/**
 * Simplified Import - Import products with basic data only (no image fetching)
 *
 * Usage: MEDUSA_BACKEND_URL=http://127.0.0.1:9000 node scripts/import-gmoto-simple.js --email admin@example.com --password your_password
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
  console.error('Usage: node import-gmoto-simple.js --email admin@example.com --password your_password');
  process.exit(1);
}

// Authenticate with Medusa v2
async function authenticate() {
  console.log('Authenticating with Medusa...');

  const response = await fetch(`${MEDUSA_BACKEND_URL}/auth/user/emailpass`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      email: adminEmail,
      password: adminPassword
    })
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Authentication failed (${response.status}): ${error}`);
  }

  const data = await response.json();

  if (!data.token) {
    throw new Error('No token received in response');
  }

  console.log('✓ Authenticated successfully\n');
  return data.token;
}

// Get or create ATV parts category
async function getOrCreateCategory(token) {
  console.log('Setting up product categories...');

  // Try to get existing category
  let response = await fetch(`${MEDUSA_BACKEND_URL}/admin/product-categories`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });

  if (response.ok) {
    const data = await response.json();
    const atvCategory = data.product_categories?.find(cat =>
      cat.name.includes('ATV') || cat.handle === 'atv-parts'
    );

    if (atvCategory) {
      console.log(`✓ Using existing category: ${atvCategory.name}\n`);
      return atvCategory.id;
    }
  }

  // Create new category
  response = await fetch(`${MEDUSA_BACKEND_URL}/admin/product-categories`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({
      name: 'ATV Части от Gmoto',
      handle: 'atv-gmoto-parts',
      is_active: true,
      is_internal: false
    })
  });

  if (response.ok) {
    const data = await response.json();
    console.log(`✓ Created category: ${data.product_category.name}\n`);
    return data.product_category.id;
  }

  console.log('⚠ Could not create category, continuing without it\n');
  return null;
}

// Import product to Medusa
async function importProduct(parsedProduct, categoryId, token) {
  const title = parsedProduct.title;

  // Transliterate Cyrillic to Latin for handle
  const cyrillicToLatin = {
    'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'е': 'e', 'ж': 'zh', 'з': 'z',
    'и': 'i', 'й': 'y', 'к': 'k', 'л': 'l', 'м': 'm', 'н': 'n', 'о': 'o', 'п': 'p',
    'р': 'r', 'с': 's', 'т': 't', 'у': 'u', 'ф': 'f', 'х': 'h', 'ц': 'ts', 'ч': 'ch',
    'ш': 'sh', 'щ': 'sht', 'ъ': 'a', 'ь': 'y', 'ю': 'yu', 'я': 'ya'
  };

  const transliterate = (text) => {
    return text.toLowerCase().split('').map(char => cyrillicToLatin[char] || char).join('');
  };

  // Generate handle with transliteration
  let handle = transliterate(title)
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '')
    .trim();

  // Ensure handle is not empty and add product ID
  if (!handle || handle.length < 2) {
    handle = `product-${parsedProduct.id}`;
  } else {
    handle = `${handle}-${parsedProduct.id}`;
  }

  // Add 30% markup and round down to nearest .X0
  const gmotoPriceEur = parsedProduct.pricePerUnit || 0;
  const priceWithMarkup = gmotoPriceEur * 1.30;
  const priceEur = Math.floor(priceWithMarkup * 10) / 10; // Round down to .X0
  const priceCents = Math.round(priceEur * 100);
  const priceBgnCents = Math.round(priceEur * 196); // 1 EUR ≈ 1.96 BGN

  const productData = {
    title,
    subtitle: `ID: ${parsedProduct.id}`,
    description: `${title}\n\nОригинална цена: €${gmotoPriceEur.toFixed(2)}\nПродуктов код: ${parsedProduct.id}\n\nВисококачествена част за ATV от gmoto.bg`,
    handle,
    is_giftcard: false,
    discountable: true,
    status: 'published',
    categories: categoryId ? [{ id: categoryId }] : [],
    options: [
      {
        title: 'Default',
        values: ['Default']
      }
    ],
    variants: [
      {
        title: 'Default',
        sku: parsedProduct.id,
        manage_inventory: false,
        prices: [
          { amount: priceCents, currency_code: 'eur' },
          { amount: priceBgnCents, currency_code: 'bgn' }
        ],
        options: {
          'Default': 'Default'
        }
      }
    ],
    metadata: {
      gmoto_id: parsedProduct.id,
      gmoto_original_price_eur: gmotoPriceEur,
      gmoto_quantity: parsedProduct.quantity || 10,
      delivery_days: parsedProduct.deliveryDays || null,
      source: 'gmoto.bg',
      needs_images: true,
      needs_description: true
    }
  };

  const response = await fetch(`${MEDUSA_BACKEND_URL}/admin/products`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(productData)
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error);
  }

  const result = await response.json();
  return result.product;
}

// Main function
async function main() {
  console.log('='.repeat(70));
  console.log('GMOTO.BG SIMPLIFIED IMPORT (Basic Data Only)');
  console.log('='.repeat(70));
  console.log(`Backend: ${MEDUSA_BACKEND_URL}\n`);

  try {
    // Authenticate
    const token = await authenticate();

    // Get or create category
    const categoryId = await getOrCreateCategory(token);

    // Load products
    const productsPath = path.join(__dirname, '../parsed-gmoto-products.json');
    const products = JSON.parse(await fs.readFile(productsPath, 'utf-8'));
    console.log(`Loaded ${products.length} products to import\n`);

    const results = { success: [], failed: [] };

    // Process each product
    for (let i = 0; i < products.length; i++) {
      const parsedProduct = products[i];
      const priceDisplay = parsedProduct.pricePerUnit ? `€${parsedProduct.pricePerUnit.toFixed(2)}` : 'N/A';

      console.log(`[${i + 1}/${products.length}] ${parsedProduct.title}`);
      console.log(`  ID: ${parsedProduct.id} | Price: ${priceDisplay} → €${(Math.floor(parsedProduct.pricePerUnit * 1.30 * 10) / 10).toFixed(2)}`);

      try {
        const imported = await importProduct(parsedProduct, categoryId, token);
        console.log(`  ✓ Imported successfully! Medusa ID: ${imported.id}\n`);

        results.success.push({
          ...parsedProduct,
          medusaId: imported.id
        });

        // Rate limiting
        if (i < products.length - 1) {
          await new Promise(resolve => setTimeout(resolve, 500));
        }

      } catch (error) {
        console.error(`  ✗ Error: ${error.message}\n`);
        results.failed.push({
          ...parsedProduct,
          error: error.message
        });
      }
    }

    // Summary
    console.log('='.repeat(70));
    console.log('IMPORT SUMMARY');
    console.log('='.repeat(70));
    console.log(`Total: ${products.length}`);
    console.log(`✓ Success: ${results.success.length}`);
    console.log(`✗ Failed: ${results.failed.length}`);

    // Save results
    await fs.writeFile(
      path.join(__dirname, '../import-results-simple.json'),
      JSON.stringify(results, null, 2)
    );
    console.log(`\nResults saved to: import-results-simple.json`);

    if (results.success.length > 0) {
      console.log(`\n✓ Successfully imported ${results.success.length} products!`);
      console.log(`  You can now add images and improve descriptions in the Medusa admin panel.`);
    }

  } catch (error) {
    console.error('\n✗ Fatal error:', error.message);
    process.exit(1);
  }
}

main();
