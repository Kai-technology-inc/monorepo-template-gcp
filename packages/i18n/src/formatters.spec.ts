import { describe, expect, it } from 'vitest';
import { createFormatters } from './formatters';

describe('createFormatters', () => {
    const date = new Date('2026-03-05T15:04:00Z');

    it('formats dates for each language', () => {
        expect(createFormatters('en', 'UTC').date(date)).toBe('Mar 5, 2026');
        expect(createFormatters('es', 'UTC').date(date)).toBe('5 mar 2026');
        expect(createFormatters('pt', 'UTC').date(date, 'short')).toBe('05/03/2026');
    });

    it('shows a calendar day as that day in any time zone, and an instant where it falls', () => {
        expect(createFormatters('es', 'America/Argentina/Buenos_Aires').date('2024-06-12')).toBe(
            '12 jun 2024',
        );
        expect(createFormatters('en', 'Pacific/Honolulu').date('2024-06-12')).toBe('Jun 12, 2024');
        expect(createFormatters('en', 'Asia/Tokyo').date('2024-06-12')).toBe('Jun 12, 2024');
        expect(
            createFormatters('es', 'America/Argentina/Buenos_Aires').date('2024-06-12T00:00:00Z'),
        ).toBe('11 jun 2024');
    });

    it('formats relative time', () => {
        const now = new Date('2026-03-06T15:04:00Z');
        expect(createFormatters('en').relativeTime(date, now)).toBe('yesterday');
        expect(createFormatters('es').relativeTime(date, now)).toBe('ayer');
    });

    it('joins lists', () => {
        expect(createFormatters('en').list(['a', 'b', 'c'])).toBe('a, b, and c');
        expect(createFormatters('es').list(['a', 'b', 'c'])).toBe('a, b y c');
    });
});
