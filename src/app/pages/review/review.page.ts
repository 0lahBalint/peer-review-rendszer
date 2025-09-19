import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from "src/app/components/header/header.component";

@Component({
  selector: 'app-review',
  templateUrl: './review.page.html',
  styleUrls: ['./review.page.scss'],
  standalone: true,
  imports: [ CommonModule, FormsModule, HeaderComponent]
})
export class ReviewPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
