import { Injectable } from '@nestjs/common';

export type FineType = 'general' | 'reserve' | 'reference';

@Injectable()
export class FineService {
  private readonly rates: Record<FineType, number> = {
    general: 5,
    reserve: 20,
    reference: 50,
  };

  private readonly maxFine = 500;

  calculate(days: number, type: FineType) {
    const chargeableDays = Math.max(days - 3, 0);
    const rate = this.rates[type];
    const total = Math.min(Math.round(chargeableDays * rate), this.maxFine);

    return {
      days,
      type,
      chargeableDays,
      rate,
      total,
    };
  }
}