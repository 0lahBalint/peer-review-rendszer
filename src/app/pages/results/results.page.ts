import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from "src/app/components/header/header.component";

@Component({
  selector: 'app-results',
  templateUrl: './results.page.html',
  styleUrls: ['./results.page.scss'],
  standalone: true,
  imports: [ CommonModule, FormsModule, HeaderComponent]
})
export class ResultsPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
