import { Injectable } from '@nestjs/common';

export type ShoppingZone = 'bangkok' | 'north' | 'south' | 'mars';

@Injectable()
export class ShoppingService {
  private readonly zoneFees: Record<ShoppingZone, number> = {
    bangkok: 0,
    north: 10,
    south: 25,
    mars: 2000000,
  };

  calculate(weight: number, zone: ShoppingZone) {
    const extraKg = weight > 1 ? Math.ceil(weight - 1) : 0;
    const baseFee = 50 + extraKg * 18;
    const zoneFee = this.zoneFees[zone];
    const total = Math.round(baseFee + zoneFee);

    return {
      weight,
      zone,
      baseFee,
      zoneFee,
      total,
    };
  }
}