import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { PongComponent } from './pong/pong.component';

@NgModule({
  declarations: [PongComponent],
  imports: [BrowserModule],
  bootstrap: [PongComponent]
})
export class AppModule {}
