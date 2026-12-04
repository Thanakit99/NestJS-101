import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { ShoppingService, ShoppingZone } from './shopping.service.js';

const VALID_ZONES: ShoppingZone[] = ['bangkok', 'north', 'south', 'mars' ,];

@Controller('shipping')
export class ShoppingController {
  constructor(private readonly shoppingService: ShoppingService) {}

  @Get()
  getShipping(
    @Query('weight') weightParam?: string,
    @Query('zone') zoneParam?: string,
  ) {
    const weight = Number(weightParam);
    if (
      weightParam === undefined ||
      weightParam.trim() === '' ||
      Number.isNaN(weight) ||
      weight <= 0
    ) {
      throw new BadRequestException('weight ต้องเป็นตัวเลขมากกว่า 0');
    }

    const zone = zoneParam?.trim() as ShoppingZone | undefined;
    if (!zone || !VALID_ZONES.includes(zone)) {
      throw new BadRequestException(
        'zone ต้องเป็น bangkok, north, south หรือ mars',
      );
    }

    return this.shoppingService.calculate(weight, zone);
  }
}