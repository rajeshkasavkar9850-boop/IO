import { Component, Input } from '@angular/core';
import { Ipost } from './shared/models/post';
import { Iperson } from './shared/models/person';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'I Love Angular';
 
 
  person :Iperson = {
    fname : 'Rajesh',
    lname : 'Kasvkar',
    age : 30
  }

   postObj :Ipost = {
  userId: 1,
  id: 101,
  title: 'Angular Card Title',
  body: 'This is the body content of the card. It describes the post details.'
};
}
