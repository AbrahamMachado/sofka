import { APIRequestContext, APIResponse, request } from '@playwright/test';

export class MascotasPage {
  private apiRequest: APIRequestContext;

  constructor(apiRequest: APIRequestContext) {
    this.apiRequest = apiRequest;
  }

  /**
   * Consulta las mascotas disponibles.
   * GET /pet/findByStatus?status=available
   */
  async consultarMascotasDisponibles(baseUrl: string): Promise<APIResponse> {
    const response = await this.apiRequest.get(`${baseUrl}/pet/findByStatus?status=available`);
    return response;
  }
}
