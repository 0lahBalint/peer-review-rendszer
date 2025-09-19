import { Component } from '@angular/core';
import { IonContent} from '@ionic/angular/standalone';
import { HeaderComponent } from "src/app/components/header/header.component";
import { NavigationComponent } from "src/app/components/navigation/navigation.component";
import { TaskListComponent } from "src/app/components/task-list/task-list.component";

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonContent, HeaderComponent, NavigationComponent, TaskListComponent],
})
export class HomePage {
  constructor() {}
}
