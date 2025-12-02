import { Component, OnInit } from '@angular/core';
import { Category } from '../../models/category.model';
import { CategoryService } from '../../services/category';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.html'
})
export class CategoriesComponent implements OnInit {
  categories: Category[] = [];
  newName = '';
  editingId: number | null = null;
  editName = '';

  constructor(private service: CategoryService) {}
  ngOnInit() { this.load(); }
  load() { this.service.getAll().subscribe(c => this.categories = c); }
  add() { if (!this.newName) return; this.service.create({name: this.newName}).subscribe(()=>{this.newName=''; this.load();}); }
  startEdit(c: Category) { this.editingId = c.id!; this.editName = c.name; }
  saveEdit(id?: number) { if(!id) return; this.service.update(id, {name: this.editName}).subscribe(()=>{ this.editingId=null; this.load(); }); }
  delete(id?: number){ if(!id) return; if(!confirm('Törölni?')) return; this.service.delete(id).subscribe(()=>this.load()); }
}
