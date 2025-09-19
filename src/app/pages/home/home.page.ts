import { Component } from '@angular/core';
import { IonContent} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from "src/app/components/header/header.component";
import { NavigationComponent } from "src/app/components/navigation/navigation.component";
import { TaskListComponent } from "src/app/components/task-list/task-list.component";
import { ReviewListComponent } from "src/app/components/review-list/review-list.component";
import { ResultListComponent } from "src/app/components/result-list/result-list.component";

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [CommonModule, IonContent, HeaderComponent, NavigationComponent, TaskListComponent, ReviewListComponent, ResultListComponent],
})
export class HomePage {
  selectedSegment: string = 'tasks';

  constructor() {}

  onSegmentChange(segment: string) {
    this.selectedSegment = segment;
  }
}
