import { Component } from '@angular/core';
import { Book } from '../../models/book.model';
import { PriceFormatPipe } from '../../pipes/price-format-pipe';
import { HoverHighlight } from '../../directives/hover-highlight';

import { NgFor, NgIf, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-book-list',
  imports: [NgFor, NgIf, NgClass, FormsModule, PriceFormatPipe, HoverHighlight],
  templateUrl: './book-list.html',
  styleUrl: './book-list.scss'
})
export class BookList {
  // search input bound to template
  searchTerm = '';

  // sample books; IDs + fields as per Book model
  books: Book[] = [
    { id: 1, title: 'Angular Basics', price: 1299, author:'Vinaya Ganugula', available: true, newArrival: false, description: 'Intro to Angular' },
    { id: 2, title: 'TypeScript in Depth', price: 650, author:'Lavanya Undamatla', available: true, newArrival: true, description: 'Advanced TS patterns' },
    { id: 3, title: 'JavaScript Mastery', price: 899, author:'Vasanth Ganugula', available: false, newArrival: false, description: 'Deep JS' },
    { id: 4, title: 'Frontend Patterns', price: 499,author:'Pavan Medisetty', available: true, newArrival: false, description: 'Design patterns' },
    { id: 5, title: 'Java Full Stack', price: 1550, author:'Krishna Akula', available: false, newArrival: false, description: 'Advanced Spring' },
  ];

  // called from template to get filtered view
  filteredBooks(): Book[] {
    const term = this.searchTerm?.trim().toLowerCase() ?? '';
    if (!term) {
      return this.books;
    }
    return this.books.filter(b => b.title.toLowerCase().includes(term));
  }

}
