import { APIRequestContext, APIResponse, request } from '@playwright/test';

export class OrdenCompraPage {
  private apiRequest: APIRequestContext;

  constructor(apiRequest: APIRequestContext) {
    this.apiRequest = apiRequest;
  }

  /**
   * Crear la orden de compra.
   * POST /store/order
   */
  async crearNuevaOrdenDeCompra(baseUrl: string, petId: string, cantidad: number): Promise<APIResponse> {
    const newOrder = {
        id: Math.floor(Math.random() * 1000000),
        petId: petId,
        quantity: cantidad,
        shipDate: new Date().toISOString(),
        status: 'placed',
        complete: true,
    };
    const response: APIResponse = await this.apiRequest.post(`${baseUrl}/store/order`, { data: newOrder });
    return response;
  }

  /**
   * Buscar orden de compra por ID.
   * GET /store/order/{orderId}
   */
  async buscarOrdenDeCompraPorIdConReintentos(baseUrl: string, ordenId: string, maxIntentos: number): Promise<APIResponse> {
    let intento = 0;
    let response: APIResponse;

    while (intento < maxIntentos) {
      intento++;
      response = await this.apiRequest.get(`${baseUrl}/store/order/${ordenId}`);
      const status = response.status();
      if (status == 200) {
        return response; 
      }
    }
    throw new Error(`No se obtuvo respuesta 200 tras ${maxIntentos} intentos para la orden ${ordenId}.`);
  }

  /**
   * Eliminar orden de compra por ID.
   * DELETE /store/order/{orderId}
   */
  async eliminarOrdenDeCompraPorId(baseUrl: string, ordenId: string): Promise<APIResponse> {
    const response: APIResponse = await this.apiRequest.delete(`${baseUrl}/store/order/${ordenId}`);
    return response;
  }
}
