import { Component, OnInit } from '@angular/core';
import { IonContent, IonList, IonItem, IonLabel, IonIcon, IonSegment, IonSegmentButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.scss'],
  imports: [IonSegment, IonSegmentButton],
})
export class NavigationComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
