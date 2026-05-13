import { Component, OnInit } from '@angular/core';
import { Ipost } from '../../models/post';
import { postsData } from '../../const/posts';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {

   postsArr : Ipost[] = []
  constructor() { }

  ngOnInit(): void {
    // API call for Post-Data
    this.postsArr = postsData
  }

}
