import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import {IonSegment, IonSegmentButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.scss'],
  imports: [IonSegment, IonSegmentButton],
})
export class NavigationComponent implements OnInit {
  @Output() segmentChange = new EventEmitter<string>();

  constructor() { }

  ngOnInit() {}

  onSegmentChange(event: any) {
    this.segmentChange.emit(event.detail.value);
  }
}
