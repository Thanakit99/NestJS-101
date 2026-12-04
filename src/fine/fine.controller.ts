import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { FineService, FineType } from './fine.service.js';

const VALID_TYPES: FineType[] = ['general', 'reserve', 'reference'];

@Controller('fine')
export class FineController {
  constructor(private readonly fineService: FineService) {}

  @Get()
  getFine(
    @Query('days') daysParam?: string,
    @Query('type') typeParam?: string,
  ) {
    const days = Number(daysParam);
    if (
      daysParam === undefined ||
      daysParam.trim() === '' ||
      Number.isNaN(days) ||
      !Number.isInteger(days) ||
      days < 0
    ) {
      throw new BadRequestException('days ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }

    const type = typeParam?.trim() as FineType | undefined;
    if (!type || !VALID_TYPES.includes(type)) {
      throw new BadRequestException(
        'type ต้องเป็น general, reserve หรือ reference',
      );
    }

    return this.fineService.calculate(days, type);
  }
}