import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { UiProducts } from './ui.products/ui.products';
import { Products } from './ui/products/products';
import { Customers } from './ui/customers/customers';

@NgModule({
  declarations: [App, UiProducts, Products, Customers],
  imports: [BrowserModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
