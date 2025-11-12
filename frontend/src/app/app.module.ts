import { NgModule } from '@angularcore';
import { BrowserModule } from '@angularplatform-browser';
import { FormsModule } from '@angularforms';
import { HttpClientModule } from '@angularcommonhttp';
import { AppRoutingModule } from '.app-routing.module';
import { AppComponent } from '.app.component';
import { SignupComponent } from '.signupsignup.component';
import { DashboardComponent } from '.dashboarddashboard.component';

@NgModule({
  declarations [
    AppComponent,
    SignupComponent,
    DashboardComponent
  ],
  imports [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  providers [],
  bootstrap [AppComponent]
})
export class AppModule { }
