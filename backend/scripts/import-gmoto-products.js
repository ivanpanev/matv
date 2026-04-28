/**
 * Import products from gmoto.bg to Medusa
 *
 * Usage:
 *   1. Copy parsed-gmoto-products.json to this directory
 *   2. Run: node scripts/import-gmoto-products.js --email admin@example.com --password your_password
 *   3. Or set MEDUSA_ADMIN_EMAIL and MEDUSA_ADMIN_PASSWORD env vars
 */

// Use native fetch (Node 18+)
const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');
const FormData = require('form-data');

const MEDUSA_BACKEND_URL = process.env.MEDUSA_BACKEND_URL || 'http://localhost:9000';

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
  console.error('Usage: node import-gmoto-products.js --email admin@example.com --password your_password');
  console.error('Or set MEDUSA_ADMIN_EMAIL and MEDUSA_ADMIN_PASSWORD environment variables');
  process.exit(1);
}

// Authenticate with Medusa v2
async function authenticate() {
  console.log('Authenticating with Medusa...');

  try {
    // Medusa v2 uses /auth/user/emailpass endpoint
    const url = `${MEDUSA_BACKEND_URL}/auth/user/emailpass`;
    console.log(`  Connecting to: ${url}`);

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: adminEmail,
        password: adminPassword
      })
    });

    console.log(`  Response status: ${response.status}`);

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Authentication failed (${response.status}): ${error}`);
    }

    // Medusa v2 returns JWT token in response body
    const data = await response.json();

    if (!data.token) {
      throw new Error('No token received in response');
    }

    console.log('✓ Authenticated successfully');
    return data.token;
  } catch (error) {
    console.error(`✗ Authentication error:`, error);
    throw error;
  }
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
      console.log(`✓ Using existing category: ${atvCategory.name}`);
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
      name: 'ATV Части',
      handle: 'atv-parts',
      is_active: true,
      is_internal: false
    })
  });

  if (response.ok) {
    const data = await response.json();
    console.log(`✓ Created category: ${data.product_category.name}`);
    return data.product_category.id;
  }

  console.log('⚠ Could not create category, continuing without it');
  return null;
}

// Search for product URL on gmoto.bg
async function findProductUrl(productId, title) {
  try {
    // Try common URL patterns first
    const slug = title
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^\w\-а-я]/gi, '');

    const possibleUrls = [
      `https://gmoto.bg/${slug},${productId}.html`,
      `https://gmoto.bg/product-${productId}.html`,
      `https://gmoto.bg/product,${productId}.html`
    ];

    for (const url of possibleUrls) {
      const response = await fetch(url, { method: 'HEAD' });
      if (response.ok) {
        return url;
      }
    }

    // If not found, try searching
    const searchUrl = `https://gmoto.bg/search?q=${productId}`;
    const response = await fetch(searchUrl);
    if (response.ok) {
      const html = await response.text();
      const urlMatch = html.match(new RegExp(`https://gmoto\\.bg/[^"']+,${productId}\\.html`));
      if (urlMatch) {
        return urlMatch[0];
      }
    }

    return null;
  } catch (error) {
    console.error(`Error finding URL for ${productId}:`, error.message);
    return null;
  }
}

// Fetch product details from gmoto.bg
async function fetchProductDetails(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) return null;

    const html = await response.text();

    const product = { url };

    // Extract title
    const titleMatch = html.match(/<h1[^>]*>([^<]+)<\/h1>/);
    if (titleMatch) product.title = titleMatch[1].trim();

    // Extract description
    const descMatch = html.match(/<div[^>]*class="[^"]*description[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
    if (descMatch) {
      product.description = descMatch[1]
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim();
    }

    // Extract images
    const imageMatches = [...html.matchAll(/<img[^>]*src="([^"]*)"[^>]*>/gi)];
    product.images = imageMatches
      .map(m => m[1].startsWith('http') ? m[1] : `https://gmoto.bg${m[1]}`)
      .filter(url => url.includes('product') || url.includes('image'))
      .slice(0, 5);

    return product;
  } catch (error) {
    console.error(`Error fetching ${url}:`, error.message);
    return null;
  }
}

// Download and upload image via Medusa API
async function downloadAndUploadImage(imageUrl, productId, token) {
  try {
    console.log(`    Downloading image...`);

    // Download image from gmoto.bg
    const response = await fetch(imageUrl);
    if (!response.ok) {
      throw new Error(`Failed to download: ${response.statusText}`);
    }

    const imageBuffer = await response.buffer();

    // Determine file extension from URL or content-type
    let ext = 'jpg';
    const contentType = response.headers.get('content-type');
    if (contentType) {
      if (contentType.includes('png')) ext = 'png';
      else if (contentType.includes('jpeg') || contentType.includes('jpg')) ext = 'jpg';
      else if (contentType.includes('webp')) ext = 'webp';
    } else {
      const urlExt = imageUrl.split('.').pop().toLowerCase().split('?')[0];
      if (['jpg', 'jpeg', 'png', 'webp'].includes(urlExt)) {
        ext = urlExt;
      }
    }

    // Generate unique filename
    const hash = crypto.createHash('md5').update(imageBuffer).digest('hex').substring(0, 8);
    const filename = `gmoto-${productId}-${hash}.${ext}`;

    // Upload via Medusa API
    console.log(`    Uploading via Medusa API: ${filename}`);

    const formData = new FormData();
    formData.append('files', imageBuffer, {
      filename: filename,
      contentType: contentType || `image/${ext}`
    });

    const uploadResponse = await fetch(`${MEDUSA_BACKEND_URL}/admin/uploads`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: formData
    });

    if (!uploadResponse.ok) {
      throw new Error(`Upload failed: ${uploadResponse.statusText}`);
    }

    const uploadResult = await uploadResponse.json();
    const publicUrl = uploadResult.uploads?.[0]?.url;

    if (!publicUrl) {
      throw new Error('No URL returned from upload');
    }

    console.log(`    ✓ Image uploaded: ${publicUrl}`);
    return publicUrl;

  } catch (error) {
    console.error(`    ✗ Error handling image: ${error.message}`);
    return null;
  }
}

// Import product to Medusa
async function importProduct(product, parsedProduct, categoryId, token) {
  const title = product.title || parsedProduct.title;

  // Generate handle
  const handle = title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
    + `-${parsedProduct.id}`;

  // Add 30% markup and round down to nearest .X0
  const gmotoPriceEur = parsedProduct.pricePerUnit || 0;
  const priceWithMarkup = gmotoPriceEur * 1.30;
  const priceEur = Math.floor(priceWithMarkup * 10) / 10; // Round down to .X0
  const priceCents = Math.round(priceEur * 100);
  const priceBgnCents = Math.round(priceEur * 196); // 1 EUR ≈ 1.96 BGN

  // Download and upload the first product image
  let localImageUrl = null;
  if (product.images && product.images.length > 0) {
    const firstImage = product.images[0];
    localImageUrl = await downloadAndUploadImage(firstImage, parsedProduct.id, token);
  }

  const productData = {
    title,
    subtitle: null,
    description: product.description || `${title} - Висококачествена част за ATV/мотоциклет от gmoto.bg`,
    handle,
    is_giftcard: false,
    discountable: true,
    images: localImageUrl ? [localImageUrl] : [],
    thumbnail: localImageUrl || null,
    status: 'published',
    categories: categoryId ? [{ id: categoryId }] : [],
    options: [{ title: 'Вариант', values: ['Стандартен'] }],
    variants: [
      {
        title: 'Стандартен',
        sku: parsedProduct.id,
        inventory_quantity: parsedProduct.quantity || 10,
        manage_inventory: true,
        prices: [
          { amount: priceCents, currency_code: 'eur' },
          { amount: priceBgnCents, currency_code: 'bgn' }
        ],
        options: [{ value: 'Стандартен' }]
      }
    ],
    metadata: {
      gmoto_id: parsedProduct.id,
      gmoto_url: product.url,
      delivery_days: parsedProduct.deliveryDays || null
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
  console.log('GMOTO.BG TO MEDUSA IMPORT SCRIPT');
  console.log('='.repeat(70));
  console.log(`Backend: ${MEDUSA_BACKEND_URL}\n`);

  try {
    // Authenticate
    const token = await authenticate();

    // Get or create category
    const categoryId = await getOrCreateCategory(token);

    // Load products
    const productsPath = path.join(__dirname, '../../parsed-gmoto-products.json');
    const products = JSON.parse(await fs.readFile(productsPath, 'utf-8'));
    console.log(`\nLoaded ${products.length} products to import\n`);

    const results = { success: [], failed: [], skipped: [] };

    // Process each product
    for (let i = 0; i < products.length; i++) {
      const parsedProduct = products[i];
      console.log(`\n[${i + 1}/${products.length}] ${parsedProduct.title}`);
      console.log(`  ID: ${parsedProduct.id} | €${parsedProduct.pricePerUnit}`);

      try {
        // Find URL
        console.log(`  Searching for product URL...`);
        const url = await findProductUrl(parsedProduct.id, parsedProduct.title);

        if (!url) {
          console.log(`  ⚠ Skipped: URL not found`);
          results.skipped.push({ ...parsedProduct, reason: 'url_not_found' });
          continue;
        }

        console.log(`  ✓ Found: ${url}`);

        // Fetch details
        console.log(`  Fetching product details...`);
        const product = await fetchProductDetails(url);

        if (!product || !product.title) {
          console.log(`  ⚠ Skipped: Could not fetch details`);
          results.skipped.push({ ...parsedProduct, url, reason: 'fetch_failed' });
          continue;
        }

        // Import to Medusa
        console.log(`  Importing to Medusa...`);
        const imported = await importProduct(product, parsedProduct, categoryId, token);

        console.log(`  ✓ Successfully imported! Medusa ID: ${imported.id}`);
        results.success.push({ ...parsedProduct, medusaId: imported.id, url });

        // Rate limiting
        if (i < products.length - 1) {
          await new Promise(resolve => setTimeout(resolve, 2000));
        }

      } catch (error) {
        console.error(`  ✗ Error: ${error.message}`);
        results.failed.push({ ...parsedProduct, error: error.message });
      }
    }

    // Summary
    console.log('\n' + '='.repeat(70));
    console.log('IMPORT SUMMARY');
    console.log('='.repeat(70));
    console.log(`Total: ${products.length}`);
    console.log(`✓ Success: ${results.success.length}`);
    console.log(`✗ Failed: ${results.failed.length}`);
    console.log(`⚠ Skipped: ${results.skipped.length}`);

    // Save results
    await fs.writeFile(
      path.join(__dirname, '../../import-results.json'),
      JSON.stringify(results, null, 2)
    );
    console.log(`\nResults saved to: import-results.json`);

  } catch (error) {
    console.error('\n✗ Fatal error:', error.message);
    process.exit(1);
  }
}

main();
