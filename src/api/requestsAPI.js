import { BaseAPI } from './baseAPI';

class RequestsAPI extends BaseAPI {
  constructor() {
    super('requests');
  }

  async getUserRequests(userId) {
    const allRequests = await this.getAll();
    return allRequests.filter(request => request.userId === userId);
  }

  async getProductRequests(productId) {
    const allRequests = await this.getAll();
    return allRequests.filter(request => request.productId === productId);
  }

  async updateStatus(id, status, adminNote = '') {
    return this.update(id, { 
      status, 
      adminNote,
      dateProcessed: new Date().toISOString().split('T')[0]
    });
  }

  async createAdoptionRequest(requestData) {
    const newRequest = {
      ...requestData,
      id: Date.now(),
      status: 'pending',
      dateRequested: new Date().toISOString().split('T')[0],
    };

    return this.create(newRequest);
  }
}

export const requestsAPI = new RequestsAPI();