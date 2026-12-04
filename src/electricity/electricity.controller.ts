import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import {
  ElectricityService,
  ElectricityType,
} from './electricity.service.js';

const VALID_TYPES: ElectricityType[] = ['residential', 'business'];

@Controller('electricity')
export class ElectricityController {
  constructor(private readonly electricityService: ElectricityService) {}

  @Get()
  getElectricity(
    @Query('units') unitsParam?: string,
    @Query('type') typeParam?: string,
  ) {
    const units = Number(unitsParam);
    if (
      unitsParam === undefined ||
      unitsParam.trim() === '' ||
      Number.isNaN(units) ||
      !Number.isInteger(units) ||
      units < 0
    ) {
      throw new BadRequestException(
        'units ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป',
      );
    }

    const type = typeParam?.trim() as ElectricityType | undefined;
    if (!type || !VALID_TYPES.includes(type)) {
      throw new BadRequestException('type ต้องเป็น residential หรือ business');
    }

    return this.electricityService.calculate(units, type);
  }
}