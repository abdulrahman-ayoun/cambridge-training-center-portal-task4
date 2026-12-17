import { TestBed } from '@angular/core/testing';
import { TrainingCenters } from './training-centers';

describe('TrainingCenters page', () => {
  async function setup() {
    const fixture = TestBed.createComponent(TrainingCenters);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const type = async (text: string) => {
      const input = page.querySelector('input') as HTMLInputElement;
      input.value = text;
      input.dispatchEvent(new Event('input'));
      await fixture.whenStable();
    };
    const names = () => [...page.querySelectorAll('.center-card h3')].map((h) => h.textContent);
    return { page, type, names };
  }

  it('shows only Active centers', async () => {
    const { names } = await setup();
    expect(names().length).toBe(6);
    expect(names()).not.toContain('Harbor Point Training Center');
    expect(names()).not.toContain('Lakeview Professional Center');
  });

  it('searches case-insensitively and keeps the Active filter', async () => {
    const { type, names } = await setup();
    await type('RIVERSIDE');
    expect(names()).toEqual(['Riverside Learning Hub']);
    await type('lakeview');
    expect(names()).toEqual([]);
  });

  it('shows a message when nothing matches', async () => {
    const { page, type } = await setup();
    await type('zzz');
    expect(page.querySelector('.empty-message')?.textContent).toContain('No training centers match');
  });
});
