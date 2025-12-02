import { Component, OnInit } from '@angular/core';
import { Publisher } from '../../models/publisher.model';
import { PublisherService } from '../../services/publisher';

@Component({
  selector: 'app-publishers',
  templateUrl: './publishers.html'
})
export class PublishersComponent implements OnInit {
  publishers: Publisher[] = [];
  newName = '';
  editingId: number | null = null;
  editName = '';

  constructor(private service: PublisherService) {}
  ngOnInit() { this.load(); }
  load() { this.service.getAll().subscribe(p => this.publishers = p); }
  add() { if(!this.newName) return; this.service.create({name:this.newName}).subscribe(()=>{this.newName=''; this.load();});}
  startEdit(p: Publisher) { this.editingId = p.id!; this.editName = p.name; }
  saveEdit(id?: number) { if(!id) return; this.service.update(id,{name:this.editName}).subscribe(()=>{this.editingId=null; this.load();}); }
  delete(id?: number){ if(!id) return; if(!confirm('Törölni?')) return; this.service.delete(id).subscribe(()=>this.load()); }
}
