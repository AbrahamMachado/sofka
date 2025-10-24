import { IWorldOptions, setWorldConstructor, World } from '@cucumber/cucumber';
import { APIResponse, APIRequestContext } from '@playwright/test';

export class CustomWorld extends World {
  baseUrl!: string;
  apiRequest!: APIRequestContext;
  response!: APIResponse;
  constructor(options: IWorldOptions) {
    super(options);
  }
}

setWorldConstructor(CustomWorld);