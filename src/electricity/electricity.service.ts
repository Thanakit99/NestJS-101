import { Injectable } from '@nestjs/common';

export type ElectricityType = 'residential' | 'business';

@Injectable()
export class ElectricityService {
  private readonly serviceCharges: Record<ElectricityType, number> = {
    residential: 40,
    business: 90,
  };

  calculate(units: number, type: ElectricityType) {
    const firstTierUnits = Math.min(units, 150);
    const extraUnits = Math.max(units - 150, 0);
    const energyCharge = firstTierUnits * 3 + extraUnits * 4;
    const serviceCharge = this.serviceCharges[type];
    const total = Math.round(energyCharge + serviceCharge);

    return {
      units,
      type,
      energyCharge,
      serviceCharge,
      total,
    };
  }
}