import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { Child1Component } from './child1/child1.component';
import { Child2Component } from './child2/child2.component';
import { Child3Component } from './child3/child3.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormTableComponent } from './form-table/form-table.component';
import { PracticeComponent } from './practice/practice.component';
import { MessageComponent } from './message/message.component';
import { ChildComponent } from './child/child.component';
import { DirectivesPracticeComponent } from './directives-practice/directives-practice.component';
import { ExerciseComponent } from './exercise/exercise.component';
import { ShadowDirective } from './shadow.directive';
import { HighlightDirective } from './highlight.directive';
import { ShadowsDirective } from './shadows.directive';
import { PurePipesComponent } from './pure-pipes/pure-pipes.component';
import { ProperCasePipePipe } from './proper-case-pipe.pipe';
import { EmployeeService } from './employee.service';
import { ServiceHandleComponent } from './service-handle/service-handle.component';
import {HttpClientModule} from '@angular/common/http'
import { ItemsModule } from './items/items.module';
import { EmpSpringComponent } from './emp-spring/emp-spring.component';

@NgModule({
  declarations: [
    AppComponent,
    Child1Component,
    Child2Component,
    Child3Component,
    FormTableComponent,
    PracticeComponent,
    MessageComponent,
    ChildComponent,
    DirectivesPracticeComponent,
    ExerciseComponent,
    ShadowDirective,
    HighlightDirective,
    ShadowsDirective,
    PurePipesComponent,
    ProperCasePipePipe,
    ServiceHandleComponent,
    EmpSpringComponent,
  
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    ItemsModule
  ],
  providers: [EmployeeService],
  bootstrap: [AppComponent]
})
export class AppModule { }
