import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-child3',
  templateUrl: './child3.component.html',
  styleUrls: ['./child3.component.css']
})
export class Child3Component {
  // name: string = 'Rohan';
  // empid: number = 64873;
  // sal: number = 748327;
  @Input() loginName: string = '';
}
