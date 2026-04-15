import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-candidate-form',
  templateUrl: './candidate-form.component.html',
})
export class CandidateFormComponent implements OnInit {
  frm!: FormGroup;
  skillsList: any[] = [];
  selectedFile: File | null = null;
  editId: number = 0;

  selectedSkills: any[] = [];

  // NEW: Variables for image preview
  imagePreview: string | ArrayBuffer | null = null;
  imgBaseUrl = 'http://localhost:5218/Images/';

  constructor(
    private fb: FormBuilder,
    private api: ApiService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.frm = this.fb.group({
      name: [''],
      birthDate: [''],
      fresher: [false],
      expectedSalary: [0],
      skills: [[]],
    });

    this.api.getSkills().subscribe((res) => {
      this.skillsList = res;

      // Check if we are in Edit mode
      this.editId = this.route.snapshot.params['id'] || 0;
      if (this.editId > 0) {
        this.loadCandidateData();
      }
    });
  }

  // NEW: Method to load existing data
  loadCandidateData() {
    this.api.getCandidateById(this.editId).subscribe((data) => {
      // Format date for the HTML input (Needs YYYY-MM-DD format)
      const formattedDate = data.birthDate ? data.birthDate.split('T')[0] : '';

      // Populate basic text/number fields
      this.frm.patchValue({
        name: data.name,
        birthDate: formattedDate,
        fresher: data.fresher,
        expectedSalary: data.expectedSalary,
      });

      // Populate image preview if it exists
      if (data.picture) {
        this.imagePreview = this.imgBaseUrl + data.picture;
      }

      // Populate selected skills (Chips)
      if (data.candidateSkills) {
        this.selectedSkills = data.candidateSkills.map((cs: any) => cs.skill);
        this.updateFormSkills();
      }
    });
  }

  // UPDATED: Now generates a live preview when a new file is chosen
  onFileChange(event: any) {
    if (event.target.files.length > 0) {
      this.selectedFile = event.target.files[0];

      // Use FileReader to show the preview immediately
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.imagePreview = e.target.result;
      };
      reader.readAsDataURL(this.selectedFile as Blob);
    }
  }

  addSkill(event: any) {
    const selectElement = event.target;
    const skillId = parseInt(selectElement.value, 10);

    if (skillId && !this.selectedSkills.find((s) => s.skillId === skillId)) {
      const skill = this.skillsList.find((s) => s.skillId === skillId);
      if (skill) {
        this.selectedSkills.push(skill);
        this.updateFormSkills();
      }
    }
    selectElement.value = '';
  }

  removeSkill(skillId: number) {
    this.selectedSkills = this.selectedSkills.filter(
      (s) => s.skillId !== skillId,
    );
    this.updateFormSkills();
  }

  updateFormSkills() {
    const ids = this.selectedSkills.map((s) => s.skillId);
    this.frm.patchValue({ skills: ids });
  }

  onSubmit() {
    const formData = new FormData();
    formData.append('name', this.frm.value.name);
    formData.append('birthDate', this.frm.value.birthDate);
    formData.append('fresher', this.frm.value.fresher);
    formData.append('expectedSalary', this.frm.value.expectedSalary.toString());
    formData.append('SkillStringify', JSON.stringify(this.frm.value.skills));

    if (this.selectedFile) {
      formData.append('PictureFile', this.selectedFile);
    }

    this.api.saveCandidate(formData, this.editId).subscribe({
      next: () => this.router.navigate(['/']),
      error: (err) => alert('Failed to save data!'),
    });
  }
}
