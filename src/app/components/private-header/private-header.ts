import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-private-header',
  styleUrl: './private-header.css',
  templateUrl: './private-header.html',
})
export class PrivateHeader {}
