import { BaseAPI } from './baseAPI';

class ProductsAPI extends BaseAPI {
  constructor() {
    super('products');
  }

  async getRecommendations(productId, limit = 4) {
    try {
      const allProducts = await this.getAll();
      const currentProduct = allProducts.find(p => p.id === parseInt(productId));
      
      if (!currentProduct) return [];

      const recommendations = allProducts
        .filter(product => 
          product.id !== currentProduct.id && 
          product.status === 'available'
        )
        .map(product => {
          let score = 0;
          
          if (product.type === currentProduct.type) score += 3;
          
          if (product.size === currentProduct.size) score += 2;
          
          if (product.location === currentProduct.location) score += 1;
          
          const ageDiff = Math.abs(product.age - currentProduct.age);
          if (ageDiff <= 1) score += 2;
          else if (ageDiff <= 3) score += 1;
          
          return { ...product, recommendationScore: score };
        })
        .sort((a, b) => b.recommendationScore - a.recommendationScore)
        .slice(0, limit);

      return recommendations;
    } catch (error) {
      console.error('Error fetching recommendations:', error);
      return [];
    }
  }

  async getByLocation(location) {
    const allProducts = await this.getAll();
    return allProducts.filter(product => 
      product.location.toLowerCase().includes(location.toLowerCase())
    );
  }

  async getByType(type) {
    const allProducts = await this.getAll();
    return allProducts.filter(product => product.type === type);
  }

  async updateStatus(id, status) {
    return this.update(id, { status });
  }
}

export const productsAPI = new ProductsAPI();