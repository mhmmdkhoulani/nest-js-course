import {
  Body,
  Controller,
  Get,
  Param,
  ParseBoolPipe,
  Post,
  Put,
  Query,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { CreatePropertyDto } from './dto/createProperty.dto';
import { IDParamPipe } from './pipes/idParamPipe';
import { ZodValidationPipe } from './pipes/zodValidationPipe';
import type { CreatePropertyDtoZod } from './dto/createPropertyZod.dto';
import { createPropertySchema } from './dto/createPropertyZod.dto';

@Controller('property')
export class PropertyController {
  @Get()
  findAll(@Query('sort', ParseBoolPipe) sort: boolean) {
    console.log(sort);
    return 'This action returns all properties';
  }

  @Get(':id/:slug')
  findOne(@Param('id') id: string, @Param('slug') slug: string) {
    return `This action returns a #${id} property with slug: ${slug}`;
  }

  //   @Post()
  //   @UsePipes(new ValidationPipe({ whitelist: true, groups: ['create'] }))
  //   create(@Body() createPropertyDto: CreatePropertyDto) {
  //     return createPropertyDto;
  //   }

  @Post()
  @UsePipes(new ZodValidationPipe(createPropertySchema))
  create(@Body() createPropertyDto: CreatePropertyDtoZod) {
    return createPropertyDto;
  }

  @Put(':id')
  @UsePipes(
    new ValidationPipe({
      whitelist: true,
      groups: ['update'],
      always: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  )
  update(
    @Param('id', IDParamPipe) id,
    @Body() updatePropertyDto: CreatePropertyDto,
  ) {
    return `This action updates a #${id} property with ${JSON.stringify(
      updatePropertyDto,
    )}`;
  }
}
