export class BaseAPI {
  constructor(endpoint) {
    this.endpoint = endpoint;
    this.baseUrl = '/db.json';
  }

  async getData() {
    const localData = localStorage.getItem(this.endpoint);
    if (localData) {
      return JSON.parse(localData);
    }

    try {
      const response = await fetch(this.baseUrl);
      const data = await response.json();
      const endpointData = data[this.endpoint] || [];
      localStorage.setItem(this.endpoint, JSON.stringify(endpointData));
      return endpointData;
    } catch (error) {
      console.error(`Error fetching ${this.endpoint}:`, error);
      return [];
    }
  }

  async saveData(data) {
    localStorage.setItem(this.endpoint, JSON.stringify(data));
    return data;
  }

  async getAll() {
    return this.getData();
  }

  async getById(id) {
    const data = await this.getData();
    return data.find(item => item.id === parseInt(id));
  }

  async create(itemData) {
    const data = await this.getData();
    const newItem = {
      ...itemData,
      id: itemData.id || Date.now(),
    };
    data.push(newItem);
    await this.saveData(data);
    return newItem;
  }

  async update(id, itemData) {
    const data = await this.getData();
    const index = data.findIndex(item => item.id === parseInt(id));
    
    if (index === -1) {
      throw new Error(`Item with id ${id} not found`);
    }

    data[index] = { ...data[index], ...itemData };
    await this.saveData(data);
    return data[index];
  }

  async delete(id) {
    const data = await this.getData();
    const filteredData = data.filter(item => item.id !== parseInt(id));
    await this.saveData(filteredData);
    return true;
  }
}