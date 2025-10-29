import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastController } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  loginForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private toastCtrl: ToastController,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      usuario: ['', [Validators.required]],
      contrasena: ['', [Validators.required, Validators.minLength(3)]],
    });
  }

  async submit() {
    if (this.loginForm.invalid) {
      const t = await this.toastCtrl.create({
        message: 'Complete los campos correctamente',
        duration: 1400,
        color: 'warning',
      });
      await t.present();
      return;
    }

    const { usuario, contrasena } = this.loginForm.value;

    // Validación simple (reemplazar por llamada a API)
    if (usuario === '1233' && contrasena === '123') {
      await this.toastCtrl.create({
        message: 'Inicio de sesión correcto',
        duration: 1000,
        color: 'success',
      }).then(to => to.present());

      // Navegar a la página principal/privada
      this.router.navigate(['/dashboard']); // ajustar ruta según proyecto
    } else {
      await this.toastCtrl.create({
        message: 'Usuario o contraseña incorrecta',
        duration: 1500,
        color: 'danger',
      }).then(to => to.present());
    }
  }
}
