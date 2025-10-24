import { Given, When, Then } from '@cucumber/cucumber';
import { expect, request, APIResponse } from '@playwright/test';
import { CustomWorld } from '../../pageobject/support/world';
import { espera } from '../../pageobject/support/wait';
import { MascotasPage } from '../../pageobject/pages/MascotasPage';
import { OrdenCompraPage } from '../../pageobject/pages/OrdenCompraPage';

let mascotasPage: MascotasPage;
let ordenCompraPage: OrdenCompraPage;

let petId: string;
let orderId: string;

Given('La API consumida por el usuario es {string}', async function (this: CustomWorld, baseUrl: string) {
  this.baseUrl = baseUrl;
  this.apiRequest = await request.newContext();
});

When('el usuario consulta las mascotas disponibles', async function (this: CustomWorld) {
    mascotasPage = new MascotasPage(this.apiRequest);

    const response: APIResponse = await mascotasPage.consultarMascotasDisponibles(this.baseUrl);
    expect(response.status()).toBe(200);

    const pets = await response.json();
    expect(pets.length).toBeGreaterThan(0);

    petId = pets[0].id;
});

When('el usuario crea la orden de compra', async function (this: CustomWorld) {
    ordenCompraPage = new OrdenCompraPage(this.apiRequest);

    const response: APIResponse = await ordenCompraPage.crearNuevaOrdenDeCompra(this.baseUrl, petId, 1);
    expect(response.status()).toBe(200);
    
    const body = await response.json();
    orderId = body.id;

    await espera(3000);
});

Then('el usuario puede consultar la orden de compra realizada', async function (this: CustomWorld) {
    ordenCompraPage = new OrdenCompraPage(this.apiRequest);
    const response: APIResponse = await ordenCompraPage.buscarOrdenDeCompraPorIdConReintentos(this.baseUrl, orderId, 5);
    expect(response.status()).toBe(200);
    
    const body = await response.json();

    expect(body.id).toEqual(orderId);
    expect(body.petId).toEqual(petId);
    expect(body.status).toEqual('placed');
});

Then('el usuario puede eliminar la orden de compra creada', async function (this: CustomWorld) {
    ordenCompraPage = new OrdenCompraPage(this.apiRequest);
    const response: APIResponse = await ordenCompraPage.eliminarOrdenDeCompraPorId(this.baseUrl, orderId);
    expect(response.status()).toBe(200);
    
    const body = await response.json();

    expect(body.code).toEqual(200);
    expect(body.type).toBe('unknown');
    expect(body.message).toEqual(orderId.toString());
});