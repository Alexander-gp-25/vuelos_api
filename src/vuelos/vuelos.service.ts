import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vuelo } from './vuelo.entity';
import { CreateVueloDto } from './dto/create-vuelo.dto';
import { UpdateVueloDto } from './dto/update-vuelo.dto';

@Injectable()
export class VuelosService {
    constructor(
        @InjectRepository(Vuelo)
        private readonly VueloRepository: Repository<Vuelo>,
    ) { }

    create(createVueloDto: CreateVueloDto) {
        const Vuelo = this.VueloRepository.create(createVueloDto);
        return this.VueloRepository.save(Vuelo);
    }

    findAll() {
        return this.VueloRepository.find();
    }

    findOne(id: string) {
        return this.VueloRepository.findOne({ where: { id } });
    }

    async update(id: string, updateVueloDto: UpdateVueloDto) {
        const Vuelo = await this.VueloRepository.findOne({ where: { id } });
        if (!Vuelo) return null;
        Object.assign(Vuelo, updateVueloDto);
        return this.VueloRepository.save(Vuelo);
    }

    async remove(id: string) {
        const Vuelo = await this.VueloRepository.findOne({ where: { id } });
        if (!Vuelo) return null;
        return this.VueloRepository.remove(Vuelo);
    }
}
