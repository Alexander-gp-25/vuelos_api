import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { VuelosService } from './vuelos.service';
import { CreateVueloDto } from './dto/create-vuelo.dto';
import { UpdateVueloDto } from './dto/update-vuelo.dto';

@Controller('Vuelos')
export class VuelosController {
    constructor(private readonly VuelosService: VuelosService) { }

    @Post()
    create(@Body() createVueloDto: CreateVueloDto) {
        return this.VuelosService.create(createVueloDto);
    }

    @Get()
    findAll() {
        return this.VuelosService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.VuelosService.findOne(id);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() updateVueloDto: UpdateVueloDto) {
        return this.VuelosService.update(id, updateVueloDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.VuelosService.remove(id);
    }
}
