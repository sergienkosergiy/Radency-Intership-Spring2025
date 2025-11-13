import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../shared/api.service';

@Component({
	selector: 'app-login',
	standalone: true,
	imports: [CommonModule, FormsModule],
	template: `
		<section class="max-w-sm">
			<h2 class="text-xl font-semibold mb-4">Login</h2>
			<form (ngSubmit)="submit()">
				<label class="block">Email <input class="input" [(ngModel)]="email" name="email" required /></label>
				<label class="block">Password <input type="password" class="input" [(ngModel)]="password" name="password" required /></label>
				<div class="mt-3"><button class="btn" type="submit">Login</button></div>
			</form>
		</section>
	`
})
export class LoginComponent {
	email = '';
	password = '';
	constructor(private api: ApiService, private router: Router) {}
	submit() {
		this.api.login(this.email, this.password).subscribe(() => { this.router.navigate(['/']); }, () => {});
	}
}

