import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-emission-calc',
  styleUrl: './emission-calc.css',
  templateUrl: './emission-calc.html',
})
export class EmissionCalc {
  private readonly fb = inject(FormBuilder);

  readonly emissionCalc = [
    { key: 'df', label: 'DF', disabled: true, placeholder: '–' },
    { key: 'limit', label: 'Limit', disabled: true, placeholder: '–' },
    { key: 'emission', label: 'Emission value', disabled: false, placeholder: '0' },
    { key: 'calculated', label: 'EM + DF', disabled: true, placeholder: '–' },
    { key: 'result', label: 'Result', disabled: true, placeholder: '–' },
  ];

  readonly components: Record<string, string | number>[] = [
    { component: 'THC', df: 1.3, limit: 100 },
    { component: 'NMHC', df: 1.3, limit: 68 },
    { component: 'NOx', df: 1.6, limit: 60 },
    { component: 'CO', df: 1.5, limit: 1000 },
    { component: 'PM', df: 1, limit: 4.5 },
  ];

  readonly form = this.fb.group({
    rows: this.fb.array(
      this.components.map((row) =>
        this.fb.group(
          Object.fromEntries(
            this.emissionCalc.map((f) => [
              f.key,
              this.fb.control({ value: row[f.key] ?? null, disabled: f.disabled }),
            ]),
          ),
        ),
      ),
    ),
  });

  readonly statement = signal(this.getStatement());

  get rows() {
    return this.form.controls.rows;
  }

  recalculate(row: FormGroup): void {
    const { df, limit, emission } = row.getRawValue();
    const value = emission === null || emission === '' ? NaN : Number(emission);
    const calculated = Number.isFinite(value) ? Math.round(value * df * 10000) / 10000 : null;

    row.patchValue({ calculated, result: this.getResult(calculated, limit) });
    this.statement.set(this.getStatement());
  }

  private getResult(calculated: number | null, limit: number): string {
    if (calculated === null || limit <= 0) return '';

    const percent = (calculated / limit) * 100;

    switch (true) {
      case percent <= 70:
        return 'V1';
      case percent <= 85:
        return 'V2';
      case percent <= 110:
        return 'V3';
      default:
        return 'Failed';
    }
  }

  private getStatement(): string {
    return 'Enter emission values to see the overall result.';
  }
}