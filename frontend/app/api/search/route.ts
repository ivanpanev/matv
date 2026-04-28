import { NextRequest, NextResponse } from 'next/server';
import { searchProducts } from '@/lib/medusa';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');

    // Validate query
    if (!query || query.trim().length < 2) {
      return NextResponse.json({ products: [] });
    }

    // Search products
    const products = await searchProducts(query.trim(), 8);

    // Return simplified product data for search dropdown
    const searchResults = products.map((product) => ({
      id: product.id,
      title: product.title,
      handle: product.handle,
      thumbnail: product.thumbnail,
      price: product.variants?.[0]?.calculated_price || product.variants?.[0]?.prices?.[0],
    }));

    return NextResponse.json({ products: searchResults });
  } catch (error) {
    console.error('Search API error:', error);
    return NextResponse.json(
      { error: 'Failed to search products' },
      { status: 500 }
    );
  }
}
