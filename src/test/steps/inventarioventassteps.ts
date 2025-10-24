import { When, Then } from '@cucumber/cucumber';
import { expect, APIResponse } from '@playwright/test';
import { CustomWorld } from '../../pageobject/support/world';
import { InventarioPage } from '../../pageobject/pages/InventarioPage';

let inventarioPage: InventarioPage;

When('el usuario ejecuta la consulta de inventario de ventas', async function (this: CustomWorld) {
    inventarioPage = new InventarioPage(this.apiRequest);

    const response: APIResponse = await inventarioPage.consultarTodoElInventarioDeVentas(this.baseUrl);
    expect(response.status()).toBe(200);

    this.response = response;
});

Then('el usuario puede ver correctamente el inventario de ventas', async function () {
  const data = await this.response.json();

  const keys = Object.keys(data);
  expect(keys.length).toBeGreaterThan(0);
});