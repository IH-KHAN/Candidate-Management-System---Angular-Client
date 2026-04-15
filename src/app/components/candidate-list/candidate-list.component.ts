import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-candidate-list',
  templateUrl: './candidate-list.component.html',
})
export class CandidateListComponent implements OnInit {
  candidates: any[] = [];
  imgBaseUrl = 'http://localhost:5218/Images/';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadCandidates();
  }

  loadCandidates() {
    this.api.getCandidates().subscribe((res) => (this.candidates = res));
  }

  delete(id: number) {
    if (confirm('Are you sure?')) {
      this.api.deleteCandidate(id).subscribe(() => this.loadCandidates());
    }
  }
}
