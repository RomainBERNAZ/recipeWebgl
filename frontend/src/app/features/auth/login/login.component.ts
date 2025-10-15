import { Component, OnInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import * as THREE from 'three';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit, OnDestroy {
  @ViewChild('webglContainer', { static: true }) webglContainer!: ElementRef;
  
  loginForm!: FormGroup;
  loading = false;
  error = '';
  returnUrl = '';

  // WebGL
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private renderer!: THREE.WebGLRenderer;
  private cube!: THREE.Mesh;
  private torus!: THREE.Mesh;
  private animationId?: number;

  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/dashboard';

    // If already logged in, redirect
    if (this.authService.isAuthenticated()) {
      this.router.navigate([this.returnUrl]);
    }

    // Initialize WebGL scene
    this.initWebGL();
    this.animate();
  }

  ngOnDestroy(): void {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
    if (this.renderer) {
      this.renderer.dispose();
    }
  }

  private initWebGL(): void {
    const container = this.webglContainer.nativeElement;
    const width = container.offsetWidth;
    const height = 300;

    // Scene
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xf5f7fa);

    // Camera
    this.camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    this.camera.position.z = 5;

    // Renderer
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setSize(width, height);
    container.appendChild(this.renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    this.scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 5, 5);
    this.scene.add(directionalLight);

    // Cell-shaded material
    const material = new THREE.MeshToonMaterial({ 
      color: 0x6B7FD7,
      gradientMap: this.createGradientMap()
    });

    // Cube
    const cubeGeometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);
    this.cube = new THREE.Mesh(cubeGeometry, material);
    this.cube.position.x = -2;
    this.scene.add(this.cube);

    // Torus
    const torusGeometry = new THREE.TorusGeometry(1, 0.4, 16, 100);
    const torusMaterial = new THREE.MeshToonMaterial({ 
      color: 0xFF9A8D,
      gradientMap: this.createGradientMap()
    });
    this.torus = new THREE.Mesh(torusGeometry, torusMaterial);
    this.torus.position.x = 2;
    this.scene.add(this.torus);
  }

  private createGradientMap(): THREE.Texture {
    const canvas = document.createElement('canvas');
    canvas.width = 2;
    canvas.height = 1;
    const context = canvas.getContext('2d')!;
    const gradient = context.createLinearGradient(0, 0, canvas.width, 0);
    gradient.addColorStop(0, '#ffffff');
    gradient.addColorStop(1, '#000000');
    context.fillStyle = gradient;
    context.fillRect(0, 0, canvas.width, canvas.height);
    const texture = new THREE.CanvasTexture(canvas);
    return texture;
  }

  private animate = (): void => {
    this.animationId = requestAnimationFrame(this.animate);

    // Rotate objects
    this.cube.rotation.x += 0.01;
    this.cube.rotation.y += 0.01;

    this.torus.rotation.x += 0.02;
    this.torus.rotation.y += 0.01;

    this.renderer.render(this.scene, this.camera);
  };

  onSubmit(): void {
    if (this.loginForm.invalid) {
      return;
    }

    this.loading = true;
    this.error = '';

    const { email, password } = this.loginForm.value;
    
    this.authService.login(email, password).subscribe({
      next: () => {
        this.router.navigate([this.returnUrl]);
      },
      error: (error: any) => {
        this.error = error.message || 'Une erreur est survenue';
        this.loading = false;
      }
    });
  }

  get f() {
    return this.loginForm.controls;
  }
}

