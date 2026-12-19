import { Component, inject, OnInit } from "@angular/core";
import { PanelModule } from 'primeng/panel';
import { DividerModule } from 'primeng/divider';
import { SliderModule } from 'primeng/slider';
import { FormsModule } from "@angular/forms";
import { ConfigService } from "../../service/config.service";
import { ButtonDirective } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { Search } from '@primeicons/angular/search';
import { Refresh } from '@primeicons/angular/refresh';
import { MessageModule } from 'primeng/message';
@Component({
    imports: [PanelModule, DividerModule, SliderModule, FormsModule,
        ButtonDirective, InputTextModule, InputGroupModule, InputGroupAddonModule,
        MessageModule, Search, Refresh],
    selector: 'app-wavelength',
    styleUrl: './wavelength.css',
    templateUrl: './wavelength.html',
})
export class Wavelength implements OnInit {
    config = inject(ConfigService).config;
    value: number = 0;
    disabled: boolean = true;
    min: number = -10;
    max: number = 10;
    prompt: string[] = [];
    step: number = 1;
    hint: string = "";
    readonly: boolean = false;

    public valider(): void {
        this.readonly = true;
    }

    public cancel(): void {
        this.readonly = false;
    }

    ngOnInit(): void {
        this.randomizeBoth();

    }

    public randomizeBoth(): void {
        this.randomizePrompt();
        this.randomizeValue();
    }

    public randomizeValue(): void {
        this.value = Math.floor(Math.random() * (this.max - this.min + 1)) + this.min;
    }

    public randomizePrompt(): void {
        const randomIndex = Math.floor(Math.random() * this.config.prompts.length);
        this.prompt = this.config.prompts[randomIndex];
    }

    public resetAll(): void {
        this.readonly = false;
        this.hint = "";
        this.randomizeBoth();
    }
}