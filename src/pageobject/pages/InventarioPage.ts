import { APIRequestContext, APIResponse, request } from '@playwright/test';

export class InventarioPage {
  private apiRequest: APIRequestContext;

  constructor(apiRequest: APIRequestContext) {
    this.apiRequest = apiRequest;
  }

  /**
   * Consultar inventario de ventas.
   * GET /store/inventory
   */
  async consultarTodoElInventarioDeVentas(baseUrl: string): Promise<APIResponse> {
    const response: APIResponse = await this.apiRequest.get(`${baseUrl}/store/inventory`);
    return response;
  }
}
