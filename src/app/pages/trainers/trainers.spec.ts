import { TestBed } from '@angular/core/testing';
import { Trainers } from './trainers';

describe('Trainers page', () => {
  async function setup() {
    const fixture = TestBed.createComponent(Trainers);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const type = async (text: string) => {
      const input = page.querySelector('input') as HTMLInputElement;
      input.value = text;
      input.dispatchEvent(new Event('input'));
      await fixture.whenStable();
    };
    const names = () => [...page.querySelectorAll('.trainer-card h3')].map((h) => h.textContent);
    return { page, type, names };
  }

  it('shows only Active trainers whose center is Active', async () => {
    const { names } = await setup();
    expect(names().length).toBe(5);
    for (const hidden of ['Priya Nair', 'Omar Reyes', 'Maya Collins', 'Ethan Walsh']) {
      expect(names()).not.toContain(hidden);
    }
  });

  it('shows the associated training center name', async () => {
    const { page } = await setup();
    expect(page.textContent).toContain('Training center: Summit Tech Campus');
  });

  it('searches case-insensitively and keeps the filters', async () => {
    const { type, names } = await setup();
    await type('sArAh');
    expect(names()).toEqual(['Sarah Lee']);
    await type('omar');
    expect(names()).toEqual([]);
  });

  it('shows a message when nothing matches', async () => {
    const { page, type } = await setup();
    await type('zzz');
    expect(page.querySelector('.empty-message')?.textContent).toContain('No trainers match');
  });
});
